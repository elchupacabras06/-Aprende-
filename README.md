# Aprende+

Primera etapa del Trabajo Final Integrador (UTN - Tecnicatura Universitaria en Programación).

Aprende+ es una plataforma educativa orientada a niños de 5 a 12 años, con un área para adultos responsables.

## Tecnologías

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- SQLite (desarrollo local)
- Drizzle ORM

## Ejecutar localmente

```bash
npm.cmd install
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm.cmd run dev`: servidor de desarrollo
- `npm.cmd run build`: build de producción
- `npm.cmd run lint`: lint
- `npm.cmd run db:generate`: genera migraciones Drizzle
- `npm.cmd run db:migrate`: aplica migraciones
- `npm.cmd run db:seed`: carga datos ficticios

## Notas

- Los datos son ficticios.
- El archivo `.db` local está ignorado por Git; se versionan migraciones.
- Turso y Vercel se configurarán en una etapa futura.
