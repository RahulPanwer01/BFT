# Database

Prisma schema lives in [schema.prisma](/home/benzom/sana-wholesale-platform/database/prisma/schema.prisma).

Typical flow:

```bash
cd database
npx prisma generate --schema prisma/schema.prisma
npx prisma migrate dev --schema prisma/schema.prisma
```

For a plain SQL seed export:

```bash
node scripts/generate-seed-sql.mjs
```
