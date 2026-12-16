import { createServerFn } from "@tanstack/react-start";

export const getResourceAvailability = createServerFn({ method: "GET" }).handler(async () => {
  const { resourceAvailability } = await import("@/data/resources.server");
  return resourceAvailability();
});
