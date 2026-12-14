/**
 * Blog/event APIs return short-lived S3 pre-signed URLs (`X-Amz-*` query).
 * Objects on `taksheelabucket` are publicly readable without the signature, so
 * stripping the query keeps images working after ISR/browser cache outlives
 * the ~5000s signature window (the intermittent broken-image bug).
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
      return parsed.toString();
    }
  } catch {
    // Keep non-URL strings (relative paths, etc.) as-is.
  }

  return trimmed;
}
