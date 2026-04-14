import { defineConfig } from 'prisma/config'
import { adapter } from '@prisma/adapter-pg'

export const dbAdapter = adapter({
  url: process.env.DATABASE_URL
})

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
})