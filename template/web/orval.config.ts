import { defineConfig } from 'orval'

export default defineConfig({
  api: {
    input: { target: '../openapi.json' },
    output: {
      target: './src/generated/api.ts',
      client: 'react-query',
      httpClient: 'fetch',
      override: {
        mutator: { path: './src/lib/apiClient.ts', name: 'apiFetch' },
        // Hooks return the response body itself. Errors are thrown as `ApiError`.
        fetch: { includeHttpResponseReturnType: false },
      },
    },
  },
})
