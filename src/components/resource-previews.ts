import scanner from "@/assets/resource-scanner.png";
import anticheat from "@/assets/resource-anticheat.jpg";
import servicios from "@/assets/resource-servicios.jpg";
import type { ResourceId } from "@/components/resource-data";

export const resourcePreviews: Record<ResourceId, { src: string; width: number; height: number }> = {
  scanner: { src: scanner, width: 530, height: 340 },
  anticheat: { src: anticheat, width: 640, height: 535 },
  servicios: { src: servicios, width: 640, height: 296 },
};

const requested = new Set<ResourceId>();

export function preloadResourcePreview(id: ResourceId) {
  if (typeof window === "undefined" || requested.has(id)) return;
  requested.add(id);
  const image = new Image();
  image.decoding = "async";
  image.fetchPriority = "low";
  image.onerror = () => requested.delete(id);
  image.src = resourcePreviews[id].src;
}
