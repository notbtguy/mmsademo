import type { CollectionConfig } from 'payload'
import { isContentAdmin, publicRead } from '../access/roles'

export const ResourceCategories: CollectionConfig = {
  slug: 'resource-categories',
  admin: {
    useAsTitle: 'name',
    group: 'Website',
  },
  access: {
    read: publicRead,
    create: isContentAdmin,
    update: isContentAdmin,
    delete: isContentAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
