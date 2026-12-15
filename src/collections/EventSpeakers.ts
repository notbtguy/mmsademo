import type { CollectionConfig } from 'payload'
import { isEventCoordinator, publicRead } from '../access/roles'

export const EventSpeakers: CollectionConfig = {
  slug: 'event-speakers',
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
    { name: 'name', type: 'text', required: true },
    { name: 'designation', type: 'text' },
    { name: 'organization', type: 'text' },
    { name: 'bio', type: 'textarea' },
    { name: 'photo', type: 'upload', relationTo: 'media' },
  ],
}
