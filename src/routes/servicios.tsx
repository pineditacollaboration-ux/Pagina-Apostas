import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { getResourceAvailability } from "@/data/resources.functions";

export const Route = createFileRoute("/servicios")({
  head: () => ({ meta: [{ title: "Servicios | SavageX Apostas" }] }),
  loader: () => getResourceAvailability(),
  component: () => <ResourcePage id="servicios" available={Route.useLoaderData().servicios} />,
});
