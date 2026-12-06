export const MEDIA_BASE = "https://clubgi-enspy.com/_next/static/media";

export function mediaUrl(filename: string) {
  return `${MEDIA_BASE}/${filename}`;
}
