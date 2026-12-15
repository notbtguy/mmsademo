import type { GlobalConfig } from 'payload'
import { isContentAdmin, publicRead } from '../access/roles'

export const AboutPageContent: GlobalConfig = {
  slug: 'about-page-content',
  label: 'About Us Page Content',
  admin: {
    group: 'Website',
  },
  access: {
    read: publicRead,
    update: isContentAdmin,
  },
  fields: [
    { name: 'history', type: 'richText' },
    { name: 'visionAndMission', type: 'richText' },
    { name: 'objectives', type: 'richText' },
    { name: 'constitutionAndBylaws', type: 'richText' },
  ],
}
