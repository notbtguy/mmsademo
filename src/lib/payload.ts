import config from '@payload-config'
import { getPayload } from 'payload'

/**
 * Thin wrapper around Payload's Local API singleton, so server
 * components/routes share one import path instead of repeating
 * `getPayload({ config })` everywhere.
 */
export const getPayloadClient = () => getPayload({ config })
