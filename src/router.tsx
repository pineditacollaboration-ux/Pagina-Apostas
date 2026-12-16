import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { requestNonce } from "./lib/security.server";
import { routeTree } from "./routeTree.gen";

const getNonce = createIsomorphicFn().server(() => requestNonce()).client(() => undefined);

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    ssr: { nonce: getNonce() },
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadDelay: 80,
    defaultPreloadStaleTime: 10000,
    defaultStaleTime: 30000,
  });

  return router;
};
