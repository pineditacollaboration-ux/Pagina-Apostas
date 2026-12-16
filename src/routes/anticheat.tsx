import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { resourcePreviews } from "@/components/resource-previews";

export const Route = createFileRoute("/anticheat")({
  head: () => ({ meta: [{ title: "Anticheat | SavageX Apostas" }], links: [{ rel: "preload", as: "image", href: resourcePreviews.anticheat.src }] }),
  component: () => <ResourcePage id="anticheat" />,
});
