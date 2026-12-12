/** Display order of accessories (as asked by the client); unknown ones go last. Client-safe. */
export const ACCESSORY_ORDER = ["display-stand", "wall-mount", "double-display-stand", "triple-katana-stand"];

export function accessoryRank(slug: string): number {
  const i = ACCESSORY_ORDER.indexOf(slug);
  return i === -1 ? ACCESSORY_ORDER.length : i;
}
