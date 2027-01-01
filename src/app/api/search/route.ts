import { createFromSource } from 'fumadocs-core/search/server'
import { source } from '@/lib/source'

// useStaticSearch reads this prerendered index on the first query.
export const revalidate = false

export const { staticGET: GET } = createFromSource(source)
