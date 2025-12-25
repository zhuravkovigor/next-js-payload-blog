import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'status', 'createdAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true, // Заголовок на разных языках
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      localized: true, // Slug на разных языках
    },
    {
      name: 'content',
      type: 'richText',
      localized: true, // Контент на разных языках
    },
    {
      name: 'excerpt',
      type: 'textarea',
      localized: true, // Краткое описание на разных языках
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'status',
      type: 'select',
      options: [
        {
          label: 'Черновик',
          value: 'draft',
        },
        {
          label: 'Опубликовано',
          value: 'published',
        },
      ],
      defaultValue: 'draft',
      required: true,
    },
  ],
  timestamps: true,
}
