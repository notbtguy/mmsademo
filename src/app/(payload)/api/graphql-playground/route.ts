import config from '@payload-config'
import { GRAPHQL_PLAYGROUND_GET } from '@payloadcms/next/routes'
import { NextResponse } from 'next/server'

const handler = GRAPHQL_PLAYGROUND_GET(config)

// Disabled outside development — the GraphQL Playground is a
// developer convenience, not something a production deployment
// should expose to the public internet.
export const GET = process.env.NODE_ENV === 'production'
  ? async () => new NextResponse('Not found', { status: 404 })
  : handler
