const pointers = import.meta.glob<{ url: string }>("../assets/media/*.asset.json", { eager: true, import: "default" });

// Maps the original public paths (e.g. "/images/computer-setup.jpg") to CDN asset URLs.
export function mediaUrl(path: string): string {
  const name = path.split("/").pop() ?? path;
  return pointers[`../assets/media/${name}.asset.json`]?.url ?? path;
}
