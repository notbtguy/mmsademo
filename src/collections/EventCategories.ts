import type { CollectionConfig } from 'payload'
import { isEventCoordinator, publicRead } from '../access/roles'

export const EventCategories: CollectionConfig = {
  slug: 'event-categories',
  admin: {
    useAsTitle: 'name',
    group: 'Events',
  },
  access: {
    read: publicRead,
    create: isEventCoordinator,
    update: isEventCoordinator,
    delete: isEventCoordinator,
  },
  fields: [
    { name: 'name', type: 'text', required: true, admin: { description: 'e.g. "Conference", "Workshop", "CME" — configurable.' } },
    { name: 'description', type: 'textarea' },
    { name: 'color', type: 'text', admin: { description: 'Optional hex color for UI badges, e.g. #167D91.' } },
  ],
}
