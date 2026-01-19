# Next + TypeScript + Prisma + Zod — User Schema Example

This workspace contains a minimal setup demonstrating a `User` Prisma model, Zod validation schemas, and Next API routes using TypeScript.

Files of interest:
- [prisma/schema.prisma](prisma/schema.prisma)
- [src/lib/schemas/user.ts](src/lib/schemas/user.ts)
- [src/lib/prisma.ts](src/lib/prisma.ts)
- [src/pages/api/users.ts](src/pages/api/users.ts)

Setup

1. Install dependencies

```bash
npm install
```

2. Set your PostgreSQL database URL in `.env`

Example `.env` entry:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
```

3. Generate Prisma client

```bash
npx prisma generate
```

4. Run migration (creates the `User` table)

```bash
npx prisma migrate dev --name init
```

5. Start Next dev server

```bash
npm run dev
```

API

- `GET /api/users` — list users
- `POST /api/users` — create user; expects JSON `{ "email": "...", "password": "...", "name": "optional" }`

Example `curl` to create a user:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"secret123","name":"Alice"}'
```
