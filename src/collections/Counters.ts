import type { CollectionConfig } from 'payload'
import { denyAll, isSuperAdmin } from '../access/roles'

/**
 * Internal, system-only collection backing atomic sequence generation
 * (application reference numbers, membership numbers, event registration
 * references). Never exposed to end users; nobody creates/updates rows
 * through the normal API — only the raw-SQL increment in
 * src/lib/referenceNumber.ts touches this table's data, via the same
 * Postgres connection Payload manages.
 */
export const Counters: CollectionConfig = {
  slug: 'counters',
  admin: {
    useAsTitle: 'key',
    group: 'Administration',
    description: 'System-managed sequence counters. Do not edit manually.',
    hidden: ({ user }) => user?.role !== 'super_admin',
  },
  access: {
    read: isSuperAdmin,
    create: denyAll,
    update: denyAll,
    delete: denyAll,
  },
  fields: [
    { name: 'key', type: 'text', required: true, unique: true, index: true },
    { name: 'value', type: 'number', required: true, defaultValue: 0 },
  ],
  timestamps: true,
}
