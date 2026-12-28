import { useGetStatus } from '@/generated/api'

/** Example page that shows whether the backend is reachable. */
export function StatusPage() {
  const status = useGetStatus()

  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Status</h1>
      {status.isPending && <p className="text-muted-foreground">Loading…</p>}
      {status.isError && (
        <p role="alert" className="text-destructive">
          {status.error.message}
        </p>
      )}
      {status.isSuccess && <p>The backend is reachable.</p>}
    </>
  )
}
