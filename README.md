<div align="center">

<img src="public/logo.png" alt="Daxerly" width="110" />

# Daxerly

Turn your GitHub activity into a thermal receipt. See what you shipped, put a playful dollar value on it, and share the result as a PNG or a link.

**[Try Daxerly for free](https://daxerly.apoorvdarshan.com)** · [Run locally](#-getting-started) · [MIT license](LICENSE)

<img src="public/og.jpg" alt="Daxerly preview" width="620" />

</div>

## Print your first receipt

1. Choose **Start with GitHub**. Review the requested permissions: Daxerly asks for `read:user`, `user:email`, and `repo`. The last scope grants broad access, including to private repositories. The app stores your OAuth token in its database.
2. On the dashboard, select **Generate Today's Receipt**. Each receipt is saved in your history.
3. Download the PNG, copy the image, or share the receipt link. Anyone with the link can see the receipt, including your display name when available. The link also generates a social preview.

**What counts as “today”?** The interface says 24 hours, but the [GitHub integration](src/lib/integrations/github.ts) currently looks back **seven days**. It checks up to 100 commits per repository across the 10 most recently pushed repositories and reads up to 100 recent events for PRs, reviews, and issues. Busy weeks can be undercounted, and consecutive receipts can overlap.

## Where the total comes from

The [estimator](src/lib/summarizer.ts) assigns a fixed amount of time to each activity and prices it at **$150 per hour**.

| Line item | Time per item | Value per item |
| --- | ---: | ---: |
| Commit | 15 min | $37.50 |
| Pull request opened | 45 min | $112.50 |
| Code review | 15 min | $37.50 |
| Issue closed | 30 min | $75.00 |

For example, two commits and one opened pull request come to $187.50. The [receipt generator](src/app/api/generate/route.ts) adds an 8.69% “productivity tax” for a **$203.79** total. Treat it as a conversation starter. It doesn't measure hours worked or tell you what to invoice.

## 🚀 Getting Started

### Prerequisites

- Node.js 24 LTS and npm
- A development [Neon](https://neon.tech) Postgres database (the app uses the Neon serverless adapter)
- A GitHub OAuth app with homepage URL `http://localhost:3000`

### 1. Clone & install

```bash
git clone https://github.com/apoorvdarshan/daxerly.git
cd daxerly
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Fill in `.env` with your local settings. Keep this file out of version control.

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (Neon) |
| `NEXTAUTH_SECRET` | Random secret — generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | App URL — `http://localhost:3000` for local dev |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | GitHub OAuth app |

Register this GitHub OAuth **callback URL** (local dev):

```
http://localhost:3000/api/auth/callback/github
```

### 3. Set up the database

```bash
npx prisma migrate deploy   # apply migrations
npx prisma generate         # generate the Prisma client
```

### 4. Run

```bash
npm run dev
```

Open <http://localhost:3000> and follow the steps above with a GitHub account that has recent activity.

## 📁 Project Structure

```
src/
├─ app/
│  ├─ api/             # auth, connections, generate, receipts, og image
│  ├─ dashboard/       # connect GitHub + generate receipts
│  ├─ receipt/[id]/    # shareable receipt page
│  ├─ privacy · tos/   # legal pages
│  └─ page.tsx         # landing
├─ components/
│  └─ Receipt.tsx      # the thermal-receipt component
└─ lib/
   ├─ integrations/    # github activity puller
   ├─ summarizer.ts    # activity → dollar-value estimator
   └─ auth.ts          # NextAuth configuration
prisma/
└─ schema.prisma       # User · Account · Session · Connection · Receipt
```

The app uses [Next.js](https://nextjs.org) 16 (App Router), React 19, [TypeScript](https://www.typescriptlang.org), and [Tailwind CSS](https://tailwindcss.com) 4. [NextAuth.js](https://next-auth.js.org) v4 uses [Prisma](https://www.prisma.io) 7 for database sessions. PNG export uses html-to-image.

## Deploying to Cloudflare Workers

The repository targets Cloudflare Workers through OpenNext. For your own deployment:

1. Set your Worker name, custom domain, and `NEXTAUTH_URL` in [wrangler.jsonc](wrangler.jsonc). Update the URL in the [build:cloudflare script](package.json) to match.
2. Register the production GitHub OAuth callback on that domain at `/api/auth/callback/github`. Configure the database URL, NextAuth secret, and GitHub client ID and secret as Worker secrets.
3. Apply migrations to the intended production database with `npx prisma migrate deploy`. With Wrangler authenticated, run `npm run build:cloudflare`, then `npm run deploy`.

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) to get started,
and [SECURITY.md](SECURITY.md) to report a vulnerability.

## 📄 License

Released under the [MIT License](LICENSE). © 2026 Apoorv Darshan.

<div align="center">
<br/>
<sub>Proof of work, formatted as a receipt.</sub>
</div>
