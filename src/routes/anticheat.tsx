import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { getResourceAvailability } from "@/data/resources.functions";

export const Route = createFileRoute("/anticheat")({
  head: () => ({ meta: [{ title: "Anticheat | SavageX Apostas" }] }),
  loader: () => getResourceAvailability(),
  component: () => <ResourcePage id="anticheat" available={Route.useLoaderData().anticheat} />,
});
