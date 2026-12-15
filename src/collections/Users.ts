import type { CollectionConfig } from 'payload'
import { ROLES, isSuperAdmin } from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role', 'isActive'],
    group: 'Administration',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000, // 10 minutes
  },
  access: {
    // Every authenticated admin may read the user list (needed to see
    // "reviewed by" / "issued by" names across the dashboard), but only
    // a Super Admin may create, update, or delete accounts.
    read: ({ req }) => Boolean(req.user),
    create: isSuperAdmin,
    update: ({ req }) => {
      if (isSuperAdmin({ req })) return true
      // A user may update their own non-privileged profile fields.
      if (req.user) return { id: { equals: req.user.id } }
      return false
    },
    delete: isSuperAdmin,
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: ROLES.CONTENT_ADMIN,
      options: [
        { label: 'Super Admin', value: ROLES.SUPER_ADMIN },
        { label: 'Content Admin', value: ROLES.CONTENT_ADMIN },
        { label: 'Membership Admin', value: ROLES.MEMBERSHIP_ADMIN },
        { label: 'Event Coordinator', value: ROLES.EVENT_COORDINATOR },
      ],
      access: {
        // Only a Super Admin can change someone's role — otherwise a
        // Content Admin could edit their own profile and self-promote.
        update: isSuperAdmin,
      },
      admin: {
        description: 'Determines what this admin user can see and do.',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      access: {
        update: isSuperAdmin,
      },
      admin: {
        description: 'Disable to revoke access without deleting the account.',
      },
    },
    {
      name: 'lastLoginAt',
      type: 'date',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    beforeLogin: [
      async ({ user }) => {
        if (user.isActive === false) {
          throw new Error('This account has been deactivated. Contact a Super Admin.')
        }
        return user
      },
    ],
    afterLogin: [
      async ({ req, user }) => {
        try {
          await req.payload.update({
            collection: 'users',
            id: user.id,
            data: { lastLoginAt: new Date().toISOString() },
            overrideAccess: true,
            req,
          })
        } catch {
          // Never block login because of a bookkeeping write failure.
        }
        return user
      },
    ],
  },
}
