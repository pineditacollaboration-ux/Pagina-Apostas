import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { resourcePreviews } from "@/components/resource-previews";

export const Route = createFileRoute("/scanner")({
  head: () => ({ meta: [{ title: "Scanner | SavageX Apostas" }], links: [{ rel: "preload", as: "image", href: resourcePreviews.scanner.src }] }),
  component: () => <ResourcePage id="scanner" />,
});
