import type {CollectionConfig} from 'payload'

export const TestItems: CollectionConfig = {
    slug: 'testItems',
    fields: [
        {
            name: 'title',
            type: 'text',
            required: true,
            admin: {
                description: 'The title of this icon box, used in the CMS only.',
            },
        },
    ],
}