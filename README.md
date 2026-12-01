# Example State University (demo)

Fictional university with sample content. Home, About, Admissions and Faculties pages; a first read-only backend; no portals yet.
The landing photo is public/images/students.jpg (confirm its licence before publishing). Other page banners use campus.svg, an original illustration.

    cd frontend
    npm install
    npm run dev      # then open http://localhost:3000

Uses Node.js. Put your own or licensed images in frontend/public/images and
replace the `.photo` placeholders in src/app/page.tsx.
The mobile menu stays open after a link is tapped; tap "Menu" to close it.

## Backend (needs Node.js and a running PostgreSQL)

Create an empty database called demo_university, then:

    cd backend
    cp .env.example .env     # put your PostgreSQL user and password in .env
    npm install
    npm run db:setup
    npm run db:seed
    npm run build
    npm start

Endpoints (under http://localhost:4000/api):
/health, /faculties, /faculties/science, /news, /news/ID (use an id from /news),
/programmes, /programmes?level=POSTGRADUATE
Run the frontend in a second terminal. The homepage and Faculties page use the API;
they show built-in sample data if the API is unavailable.
The Prisma schema is in backend/prisma. db push is for early development;
create migrations before using data you need to keep.

If you set up the database with the earlier version and db:setup fails, you can reset it with
`npx prisma db push --force-reset`. WARNING: this deletes all data in the database named
in .env. Use it only for this demo database, then run npm run db:seed again.

## Deploying the backend on Railway

1. Backend service > Settings > Root Directory: /backend
2. Add a PostgreSQL database to the same Railway project.
3. Backend service > Variables: DATABASE_URL = ${{Postgres.DATABASE_URL}}
   (use your database service's exact name in place of Postgres). Do not add PORT.
4. Settings > Pre-deploy Command: npm run db:deploy
   This creates the tables and loads sample data. It runs on each deploy and
   resets edits to the seeded records. Use only with this demo database.
5. Deploy, then under Settings > Networking generate a domain and open /api/health.

For a hosted frontend, use a second service with Root Directory /frontend and set
API_URL = https://YOUR-BACKEND-DOMAIN/api
