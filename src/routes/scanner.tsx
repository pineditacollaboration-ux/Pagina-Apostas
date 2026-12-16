import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { getResourceAvailability } from "@/data/resources.functions";

export const Route = createFileRoute("/scanner")({
  head: () => ({ meta: [{ title: "Scanner | SavageX Apostas" }] }),
  loader: () => getResourceAvailability(),
  component: () => <ResourcePage id="scanner" available={Route.useLoaderData().scanner} />,
});
