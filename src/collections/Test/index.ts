import type {CollectionConfig} from "payload";

export const TestMain: CollectionConfig = {
    slug: 'testMain',
    fields: [
        {
            name: 'title',
            type: 'text',
            required: true,
            admin: {
                description: 'The title of this icon box, used in the CMS only.',
            },
        },
        {
            name: 'items',
            type: 'relationship',
            relationTo: 'testItems',
            hasMany: true,
            admin: {
                isSortable: true
            }
        }
    ],
}