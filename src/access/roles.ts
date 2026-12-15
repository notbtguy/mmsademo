import type { Access, AccessArgs } from 'payload'
import type { User } from '../../payload-types'

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  CONTENT_ADMIN: 'content_admin',
  MEMBERSHIP_ADMIN: 'membership_admin',
  EVENT_COORDINATOR: 'event_coordinator',
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]

type ReqUser = AccessArgs<User>['req']

const hasRole = (req: ReqUser, ...roles: Role[]): boolean => {
  const user = req.user
  if (!user || !user.isActive) return false
  return roles.includes(user.role as Role)
}

export const isSuperAdmin = ({ req }: { req: ReqUser }): boolean =>
  hasRole(req, ROLES.SUPER_ADMIN)

export const isContentAdmin = ({ req }: { req: ReqUser }): boolean =>
  hasRole(req, ROLES.SUPER_ADMIN, ROLES.CONTENT_ADMIN)

export const isMembershipAdmin = ({ req }: { req: ReqUser }): boolean =>
  hasRole(req, ROLES.SUPER_ADMIN, ROLES.MEMBERSHIP_ADMIN)

export const isEventCoordinator = ({ req }: { req: ReqUser }): boolean =>
  hasRole(req, ROLES.SUPER_ADMIN, ROLES.EVENT_COORDINATOR)

export const isAnyAdmin = ({ req }: { req: ReqUser }): boolean =>
  hasRole(
    req,
    ROLES.SUPER_ADMIN,
    ROLES.CONTENT_ADMIN,
    ROLES.MEMBERSHIP_ADMIN,
    ROLES.EVENT_COORDINATOR,
  )

export const isActiveUser = ({ req }: { req: ReqUser }): boolean =>
  Boolean(req.user?.isActive)

/** Public read access: anyone (including anonymous) may read. */
export const publicRead: Access = () => true

/** Nobody may perform this action through the API — enforced for immutable audit trails. */
export const denyAll: Access = () => false

/**
 * Published-only read: admins (any active role) see every document via the
 * admin UI; anonymous/public callers are transparently filtered to published
 * documents only, enforced at the query level so it cannot be bypassed by
 * calling the REST/GraphQL API directly instead of going through the UI.
 */
export const publishedOrAdmin: Access = ({ req }) => {
  if (isAnyAdmin({ req })) return true
  return {
    _status: {
      equals: 'published',
    },
  }
}

/** Active-only read for reference-style public collections (categories, speakers, etc). */
export const activeOrAdmin: Access = ({ req }) => {
  if (isAnyAdmin({ req })) return true
  return {
    isActive: {
      equals: true,
    },
  }
}
