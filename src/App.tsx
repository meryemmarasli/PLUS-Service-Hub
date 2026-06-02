import { Button, Grid, Column, Heading, Section, Tile } from '@carbon/react'
import { AppShell } from './components/AppShell'
import { SupabaseStatus } from './components/SupabaseStatus'

function App() {
  return (
    <AppShell>
      <Grid>
        <Column lg={16} md={8} sm={4}>
          <Section level={1}>
            <Heading>PLUS Service Hub</Heading>
          </Section>
          <p style={{ marginBottom: '2rem', maxWidth: '40rem' }}>
            Carbon UI with Supabase for auth, Postgres, and realtime. Configure
            your project in <code>.env</code> to load the service catalog below.
          </p>
        </Column>
        <Column lg={16} md={8} sm={4}>
          <SupabaseStatus />
        </Column>
        <Column lg={8} md={4} sm={4}>
          <Tile>
            <h3 style={{ marginTop: 0 }}>Local development</h3>
            <p>
              Start the Supabase stack with Docker, apply migrations, then copy
              the anon key into <code>.env</code>.
            </p>
            <Button
              kind="tertiary"
              href="https://supabase.com/docs/guides/getting-started"
              target="_blank"
              rel="noreferrer"
            >
              Supabase docs
            </Button>
          </Tile>
        </Column>
        <Column lg={8} md={4} sm={4}>
          <Tile>
            <h3 style={{ marginTop: 0 }}>UI components</h3>
            <p>
              <a
                href="https://react.carbondesignsystem.com/"
                target="_blank"
                rel="noreferrer"
              >
                Carbon React Storybook
              </a>
            </p>
          </Tile>
        </Column>
      </Grid>
    </AppShell>
  )
}

export default App
