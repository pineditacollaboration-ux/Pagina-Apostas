import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { resourcePreviews } from "@/components/resource-previews";

export const Route = createFileRoute("/servicios")({
  head: () => ({ meta: [{ title: "Servicios | SavageX Apostas" }], links: [{ rel: "preload", as: "image", href: resourcePreviews.servicios.src }] }),
  component: () => <ResourcePage id="servicios" />,
});
