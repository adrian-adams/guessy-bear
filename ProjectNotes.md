## Step 1: Claude installtion of Next.js & Prisma:

npx create-next-app@latest guessy-bear

npm install prisma@7 --save-dev
<!-- prisma is the command-line tool (migrations and so on). It's a dev tool, so it goes in devDependencies. -->

npm install @prisma/client@7 @prisma/adapter-pg pg dotenv
<!-- @prisma/client is the code your app uses to talk to the database. -->

npm install @types/pg --save-dev
<!--pg is the actual Postgres driver, and @prisma/adapter-pg connects Prisma to it. Recent Prisma versions need this adapter. -->

npx prisma init --output ../app/generated/prisma
<!-- prisma/schema.prisma is where your tables will live (next step). -->
<!-- prisma.config.ts tells Prisma where to find your database. -->
<!--.env holds your secret connection string. -->

npx prisma migrate status
<!-- check conneciton -->

## Step 2: Create Table

/prisma/schema.prisma

How to read (Claude):

<!-- model becomes a table, and each line inside is a column. -->
<!-- @id @default(autoincrement()) makes the primary key a number that counts up automatically. -->
<!-- enum limits a column to a fixed list of values, which is how your roles (Admin, Creative, Dev and so on) work. -->
<!-- brandId + brand @relation(...) is a foreign key. An Account belongs to one Brand, and brandId stores which one. -->
<!-- Account[] on the other side is the "has many" half of the relationship. It isn't a real column, just a convenience so you can ask for a brand's accounts. -->
<!-- User and Brand both list each other (Brand[] / User[]). Prisma turns that into a many-to-many link, so one user can work across several brands. -->
<!-- String? means optional, so it can be empty. -->
<!-- Invoices link to an Account, not to a Job. That matches your decision that invoices are separate from jobs. -->

## Step 3: Write SQL

npx prisma migrate dev --name init

## Step 4: Build tables on Neon

npx prisma generate

<!-- Tables are now created on Neon -->

## Step 5: Sned/Seed test data to Neon

npm install tsx --save-dev
<!-- tsx lets you run a .ts file directly from the terminal. -->

Create a seed.ts file: C:\Dev_Fullstack\guessy-bear\prisma\seed.ts

Update prisma7.config.ts to include seed.ts file:

C:\Dev_Fullstack\guessy-bear\prisma7.config.ts

migrations: {
  path: "prisma/migrations",
  seed: "tsx prisma/seed.ts",
},

Run seed.ts:
npx prisma db seed

## Step 6: Create Prisma client to access data

C:\Dev_Fullstack\guessy-bear\lib\prisma.ts

<!-- Exmaple of how data can be fteched -->

import { prisma } from "@/lib/prisma";

const brands = await prisma.brand.findMany({
  include: { accounts: { include: true } }
})

## Step 7: Structure app layout

