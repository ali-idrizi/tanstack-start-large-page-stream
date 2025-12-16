import type { QueryClient } from "@tanstack/react-query"

import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister"
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client"

type Props = {
  queryClient: QueryClient
  children: React.ReactNode
}

const QUERY_CACHE_KEY = "large-page-stream-query-cache"
const QUERY_CACHE_BUSTER = "large-page-stream-v1"

const persister = createAsyncStoragePersister({
  key: QUERY_CACHE_KEY,
  storage: import.meta.env.SSR ? undefined : window.localStorage,
  throttleTime: 0,
})

export function QueryProvider({ queryClient, children }: Props) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        buster: QUERY_CACHE_BUSTER,
        dehydrateOptions: {
          shouldDehydrateMutation: () => false,
          shouldDehydrateQuery: () => false,
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  )
}
