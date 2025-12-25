# Next.js Payload Blog

Modern multilingual blog built with Next.js 15 and Payload CMS 3.0 with complete SEO optimization.

## Features

### Multilingual Support

The project supports multilingual content through URL-based routing:

- **Russian**: `http://localhost:3000/ru` (default language)
- **English**: `http://localhost:3000/en`

Automatic redirect from root URL to `/ru`. Language switcher is built into the interface.

**Localization Documentation:**

- [Quick Locale Routing Guide](./LOCALE-ROUTING.md)
- [Detailed Localization Documentation](./LOCALIZATION.md)
- [Technical Multilingual Routing Documentation](./docs/MULTILINGUAL-ROUTING.md)

### SEO Optimization

The project is fully optimized for search engines:

- Meta tags (title, description, keywords)
- Open Graph for social networks (Facebook, LinkedIn)
- Twitter Cards for Twitter/X
- Schema.org structured data (JSON-LD)
- Canonical URLs to prevent content duplication
- Hreflang tags for multilingual content
- Auto-generated sitemap.xml
- Configured robots.txt

**SEO Documentation:**

- [SEO Guide](./docs/SEO.md)
- [SEO Checklist](./docs/SEO-CHECKLIST.md)

### Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **CMS**: Payload CMS 3.0
- **Database**: SQLite (local), MongoDB (production)
- **Styling**: Tailwind CSS 4
- **Rich Text**: Lexical Editor
- **Testing**: Playwright (E2E), Vitest (Integration)

## Project Structure

```
src/
├── app/
│   ├── (frontend)/           # Frontend application
│   │   └── [locale]/         # Localized routes
│   │       ├── layout.tsx
│   │       ├── page.tsx
│   │       └── posts/[slug]/ # Post pages
│   ├── (payload)/            # Payload admin panel
│   │   ├── admin/
│   │   └── api/              # API endpoints
│   ├── robots.ts             # robots.txt generator
│   └── sitemap.ts            # sitemap.xml generator
├── collections/              # Payload CMS collections
│   ├── Comments.ts           # Comments collection
│   ├── Media.ts              # Media collection
│   ├── Posts.ts              # Posts collection
│   └── Users.ts              # Users collection
├── components/               # React components
│   ├── AlternateLinks.tsx    # Hreflang tags
│   ├── CommentForm.tsx       # Comment form
│   ├── Header.tsx            # Site header
│   ├── JsonLd.tsx            # Schema.org data
│   ├── LanguageSwitcher.tsx  # Language switcher
│   └── ThemeToggle.tsx       # Theme toggle
├── lib/                      # Utilities
│   ├── i18n.ts               # i18n configuration
│   ├── metadata.ts           # Metadata generator
│   └── payload.ts            # Payload client
├── translations/             # Translations
│   └── custom.ts
├── middleware.ts             # Next.js middleware
├── payload.config.ts         # Payload configuration
└── payload-types.ts          # TypeScript types (auto-generated)
```

## Quick Start

### Local Development

1. **Clone the repository**

```bash
git clone <repository-url>
cd next-js-payload-blog
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Set up environment variables**

```bash
cp .env.example .env
```

Edit `.env` and configure:

- `PAYLOAD_SECRET` - secret key for Payload
- `DATABASE_URL` - database URL (optional for production)

4. **Start the dev server**

```bash
pnpm dev
```

5. **Open the application**

- Frontend: `http://localhost:3000`
- Admin Panel: `http://localhost:3000/admin`

On first launch, follow the instructions to create an admin user.

### Docker (Optional)

If you prefer to use Docker:

1. Make sure the `.env` file is created
2. Start the containers:

```bash
docker-compose up
```

To run in background mode, add the `-d` flag:

```bash
docker-compose up -d
```

## Scripts

```bash
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Lint code
pnpm generate:types   # Generate TypeScript types
pnpm generate:importmap # Generate import map
pnpm test             # Run all tests
pnpm test:e2e         # E2E tests (Playwright)
pnpm test:int         # Integration tests (Vitest)
```

## Payload Collections

### Users

Auth-enabled collection. Users have access to the admin panel.

### Posts

Main blog collection:

- Draft and versioning support
- Lexical rich text editor
- Multilingual content
- SEO fields (title, description, keywords)
- Author relationship

### Comments

Comment system for posts:

- Post and author relationship
- Moderation (approved/pending)
- Tree structure (optional)

### Media

File upload collection:

- Automatic image size generation
- Focal point support
- Manual cropping and scaling

## Testing

### E2E Tests (Playwright)

Testing user scenarios:

```bash
pnpm test:e2e
```

### Integration Tests (Vitest)

Testing API and components:

```bash
pnpm test:int
```

## Production Deployment

### Build

```bash
pnpm build
pnpm start
```

### Database

For production, MongoDB is recommended. Configure `DATABASE_URL` in `.env`:

```
DATABASE_URL=mongodb://username:password@host:port/database
```

## Documentation

- [API Examples](./docs/API-EXAMPLES.md)
- [Feature Checklist](./docs/CHECKLIST.md)
- [Fixes History](./docs/FIXES.md)
- [Multilingual Routing](./docs/MULTILINGUAL-ROUTING.md)
- [SEO Optimization](./docs/SEO.md)
- [SEO Checklist](./docs/SEO-CHECKLIST.md)
- [Localization](./LOCALIZATION.md)
- [Locale Routing](./LOCALE-ROUTING.md)
- [AI Agent Rules](./AGENTS.md)

## Support

If you have any questions or issues:

- [Payload CMS Discord](https://discord.com/invite/payload)
- [GitHub Discussions](https://github.com/payloadcms/payload/discussions)
- [Payload CMS Documentation](https://payloadcms.com/docs)

## License

MIT
