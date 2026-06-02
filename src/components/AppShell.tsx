import { useState, type ReactNode } from 'react'
import {
  Content,
  Header,
  HeaderGlobalAction,
  HeaderGlobalBar,
  HeaderMenuButton,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  SideNav,
  SideNavItems,
  SideNavLink,
  Theme,
} from '@carbon/react'
import { Notification } from '@carbon/icons-react'

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [isSideNavExpanded, setIsSideNavExpanded] = useState(false)

  return (
    <Theme theme="g10">
      <Header aria-label="PLUS Service Hub">
        <HeaderMenuButton
          aria-label={isSideNavExpanded ? 'Close menu' : 'Open menu'}
          onClick={() => setIsSideNavExpanded((open) => !open)}
          isActive={isSideNavExpanded}
        />
        <HeaderName href="/" prefix="PLUS">
          Service Hub
        </HeaderName>
        <HeaderNavigation aria-label="PLUS Service Hub">
          <HeaderMenuItem href="#">Services</HeaderMenuItem>
          <HeaderMenuItem href="#">Documentation</HeaderMenuItem>
        </HeaderNavigation>
        <HeaderGlobalBar>
          <HeaderGlobalAction aria-label="Notifications">
            <Notification size={20} />
          </HeaderGlobalAction>
        </HeaderGlobalBar>
      </Header>
      <SideNav
        aria-label="Side navigation"
        expanded={isSideNavExpanded}
        isPersistent={false}
        onOverlayClick={() => setIsSideNavExpanded(false)}
      >
        <SideNavItems>
          <SideNavLink href="/">Home</SideNavLink>
          <SideNavLink href="#">Services</SideNavLink>
          <SideNavLink href="#">Settings</SideNavLink>
        </SideNavItems>
      </SideNav>
      <Content>{children}</Content>
    </Theme>
  )
}
