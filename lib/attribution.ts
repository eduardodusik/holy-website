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

export const webEvents = [
  "$pageview", "web_invite_opened", "web_invite_email_clicked", "web_waitlist_accepted",
] as const;
export type WebEvent = typeof webEvents[number];
