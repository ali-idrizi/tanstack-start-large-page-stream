import type { QueryClient } from "@tanstack/react-query"

import { HeadContent, Outlet, Scripts, createRootRouteWithContext } from "@tanstack/react-router"
import { QueryProvider } from "~/providers/query/provider"
import "~/styles/global.css"

type RootContext = {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RootContext>()({
  head: () => ({
    meta: [
      { name: "charset", content: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  const { queryClient } = Route.useMatch().context

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <QueryProvider queryClient={queryClient}>
          <Outlet />
        </QueryProvider>
        <Scripts />
      </body>
    </html>
  )
}
