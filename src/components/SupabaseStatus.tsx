import { useEffect, useState } from 'react'
import {
  DataTable,
  InlineNotification,
  SkeletonText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  Tile,
} from '@carbon/react'
import { useSupabase } from '../contexts/SupabaseProvider'
import type { Service } from '../types/database'

type ConnectionState = 'loading' | 'connected' | 'error' | 'unconfigured'

export function SupabaseStatus() {
  const { client, configured, isLoading: authLoading } = useSupabase()
  const [connectionState, setConnectionState] =
    useState<ConnectionState>('loading')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [services, setServices] = useState<Service[]>([])

  useEffect(() => {
    if (!configured || !client) {
      setConnectionState('unconfigured')
      setServices([])
      return
    }

    if (authLoading) {
      setConnectionState('loading')
      return
    }

    let cancelled = false

    const supabase = client

    async function loadServices() {
      setConnectionState('loading')
      setErrorMessage(null)

      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('name')

      if (cancelled) return

      if (error) {
        setConnectionState('error')
        setErrorMessage(error.message)
        setServices([])
        return
      }

      setServices(data ?? [])
      setConnectionState('connected')
    }

    void loadServices()

    return () => {
      cancelled = true
    }
  }, [authLoading, client, configured])

  const statusTag = (() => {
    switch (connectionState) {
      case 'connected':
        return <Tag type="green">Connected</Tag>
      case 'error':
        return <Tag type="red">Error</Tag>
      case 'unconfigured':
        return <Tag type="gray">Not configured</Tag>
      default:
        return <Tag type="cool-gray">Checking…</Tag>
    }
  })()

  const headers = [
    { key: 'name', header: 'Name' },
    { key: 'slug', header: 'Slug' },
    { key: 'description', header: 'Description' },
  ]

  const rows = services.map((service) => ({
    id: service.id,
    name: service.name,
    slug: service.slug,
    description: service.description ?? '—',
  }))

  return (
    <Tile>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1rem',
        }}
      >
        <h3 style={{ margin: 0 }}>Supabase</h3>
        {statusTag}
      </div>

      {connectionState === 'unconfigured' && (
        <InlineNotification
          kind="info"
          lowContrast
          hideCloseButton
          subtitle="Copy .env.example to .env and set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY. For local dev, run npm run supabase:start after Docker is running."
          title="Environment variables required"
        />
      )}

      {connectionState === 'error' && errorMessage && (
        <InlineNotification
          kind="error"
          lowContrast
          hideCloseButton
          subtitle={errorMessage}
          title="Could not reach Supabase"
        />
      )}

      {connectionState === 'loading' && <SkeletonText />}

      {connectionState === 'connected' && (
        <DataTable rows={rows} headers={headers} isSortable>
          {({
            rows: tableRows,
            headers: tableHeaders,
            getHeaderProps,
            getRowProps,
            getTableProps,
          }) => (
            <TableContainer title="Service catalog">
              <Table {...getTableProps()}>
                <TableHead>
                  <TableRow>
                    {tableHeaders.map((header) => {
                      const { key, ...headerProps } = getHeaderProps({ header })
                      return (
                        <TableHeader key={key} {...headerProps}>
                          {header.header}
                        </TableHeader>
                      )
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableRows.map((row) => {
                    const { key, ...rowProps } = getRowProps({ row })
                    return (
                      <TableRow key={key} {...rowProps}>
                        {row.cells.map((cell) => (
                          <TableCell key={cell.id}>{cell.value}</TableCell>
                        ))}
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DataTable>
      )}
    </Tile>
  )
}
