export const SITE_URL = "https://granvilledigital.net";
export const SITE_NAME = "Granville Digital Network";
export const SITE_DESCRIPTION =
  "QR-enabled neighborhood advertising that helps Granville County businesses get discovered in the places local customers already gather.";

export const SERVICE_AREAS = ["Oxford", "Creedmoor", "Butner", "Stem", "Stovall"] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}
