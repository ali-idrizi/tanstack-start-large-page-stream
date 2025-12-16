import { QueryClient } from "@tanstack/react-query"

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1_000 * 30,
        gcTime: 1_000 * 60 * 5,
        refetchOnWindowFocus: false,
      },
    },
  })
}
