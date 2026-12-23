#!/usr/bin/env bash
# Build the site and push it to S3 + invalidate CloudFront.
# Reads BUCKET and DISTRIBUTION_ID from the environment, or from the CloudFormation stack outputs.
set -euo pipefail

STACK_NAME="${STACK_NAME:-personal-blog}"
REGION="${AWS_REGION:-us-east-1}"

output() {
  aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK_NAME" \
    --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text
}
BUCKET="${BUCKET:-$(output BucketName)}"
DISTRIBUTION_ID="${DISTRIBUTION_ID:-$(output DistributionId)}"
export SITE_URL="${SITE_URL:-$(output SiteURL)}"

if [[ -z "$BUCKET" || "$BUCKET" == "None" ]]; then
  echo "Couldn't find stack '$STACK_NAME' in $REGION. Create it first (see README)." >&2
  exit 1
fi

echo "→ Building for $SITE_URL…"
npm run build --silent

echo "→ Uploading to s3://$BUCKET"
# Hashed assets: cache for a year. Everything else (HTML, XML, etc.): always revalidate.
aws s3 sync dist/ "s3://$BUCKET/" --delete \
  --exclude "*" --include "_astro/*" \
  --cache-control "public,max-age=31536000,immutable"
aws s3 sync dist/ "s3://$BUCKET/" --delete \
  --exclude "_astro/*" \
  --cache-control "public,max-age=0,must-revalidate"

echo "→ Invalidating CloudFront ($DISTRIBUTION_ID)"
aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*" \
  --query 'Invalidation.Id' --output text

echo "✓ Deployed: $SITE_URL"
