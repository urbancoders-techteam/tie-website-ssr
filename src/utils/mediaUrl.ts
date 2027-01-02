/**
 * Blog and event APIs return short-lived S3 pre-signed URLs (`X-Amz-*` query).
 * Objects on `taksheelabucket` are publicly readable, so dropping the signature
 * keeps the image URL valid after ISR, CDN, or browser cache outlives the
 * ~5000s signature window. Expired signatures return 403 and the browser shows
 * a broken image, often without a JavaScript console exception.
 */
export function toStableMediaUrl(
  url: string | null | undefined,
): string | undefined {
  if (typeof url !== "string") return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    const isAwsS3 =
      parsed.hostname.includes(".amazonaws.com") ||
      parsed.hostname.includes(".s3.");
    const hasAwsSignature =
      parsed.searchParams.has("X-Amz-Algorithm") ||
      parsed.searchParams.has("X-Amz-Signature") ||
      parsed.searchParams.has("AWSAccessKeyId");

    if (isAwsS3 && hasAwsSignature) {
      parsed.search = "";
      parsed.hash = "";
      return parsed.toString();
    }
  } catch {
    // Keep non-URL strings such as relative paths.
  }

  return trimmed;
}
