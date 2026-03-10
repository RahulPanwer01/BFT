export const siteUrl = "http://localhost:3000";
export const siteName = "Butterfly Fashion Trading";

export function buildTitle(title?: string) {
  return title ? `${title} | ${siteName}` : siteName;
}
