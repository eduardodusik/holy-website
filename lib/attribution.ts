// One entry per published link. Never pass through arbitrary URL values or ad IDs.
export const instagramLaunch = {
  utm_source: "instagram",
  utm_medium: "social",
  utm_campaign: "holy_launch",
} as const;

const placements = ["bio", "stories", "reels"] as const;
export type Placement = typeof placements[number] | "untagged";

export function isPlacement(value: unknown): value is Placement {
  return value === "untagged" || placements.some(item => item === value);
}

export function placementFor(search: string): Placement {
  const params = new URLSearchParams(search);
  for (const [name, value] of Object.entries(instagramLaunch)) {
    if (params.getAll(name).length !== 1 || params.get(name) !== value) return "untagged";
  }
  const content = params.getAll("utm_content");
  return content.length === 1 && isPlacement(content[0]) ? content[0] : "untagged";
}

// One campaign for the whole site so that the Apple reporting threshold is shared.
// Neither the PostHog visit ID nor incoming URL parameters are included in this link.
export const appStoreCampaign = "holy_site";
export const appStoreLink =
  `https://apps.apple.com/br/app/id6847308615?pt=129978099&ct=${appStoreCampaign}&mt=8`;

export const downloadLocations = ["header", "hero", "album", "closing"] as const;
export type DownloadLocation = typeof downloadLocations[number];
export type WebEvent =
  | { event: "$pageview" }
  | { event: "web_app_store_clicked"; button_location: DownloadLocation };

export function isWebEvent(value: object): value is WebEvent {
  if (!("event" in value)) return false;
  const keys = Object.keys(value).length;
  if (value.event === "$pageview") return keys === 1;
  return value.event === "web_app_store_clicked" && keys === 2 && "button_location" in value
    && downloadLocations.some(location => location === value.button_location);
}
