# Consultasa: nueva web

Reconstrucción completa de consultasa.es (valoración y consultoría inmobiliaria, Cádiz y Madrid).
La web antigua (Joomla 3.7.3 + PHP 7.0) está **infectada con malware**: ver [auditoria/informe.md](auditoria/informe.md).

```
consultasa/
├── auditoria/informe.md   diagnóstico de la web actual (seguridad, fallos, SEO)
├── contenido-actual.md    texto recuperado de la web antigua
├── web/                   código de la nueva web (Next.js + PostgreSQL)
├── render.yaml            Blueprint de Render (despliegue)
├── docs/publicar.md       paso a paso: Neon + Render
├── DECISIONES.md  PENDIENTES.md
```

## Qué hay

- **Web pública**: Inicio, Quiénes somos, Servicios (RICS, hipotecarias, fiscales/periciales,
  consultoría técnica), Publicaciones, Contacto, Aviso legal, Privacidad, Cookies y 404.
- **Base de datos** (PostgreSQL en Neon): mensajes del formulario de contacto y publicaciones.
- **Panel `/admin`** con contraseña: leer, marcar y borrar mensajes; crear, editar y borrar publicaciones.
- **Formulario** con validación, antispam (campo trampa, tiempo mínimo, límite de 5 envíos/10 min por IP)
  y aviso opcional por correo (SMTP). Los mensajes siempre se guardan aunque falle el correo.
- **Redirecciones 308** de todas las URL de Joomla (`/index.php/...`) a las nuevas.
- **SEO**: títulos y descripciones por página, canonical, sitemap con publicaciones, datos estructurados
  `ProfessionalService`. **Modo propuesta** activado por defecto: `noindex`, `robots.txt` bloqueando todo
  y aviso visible.
- **Seguridad**: sin CMS ni plugins, cabeceras de seguridad, sesión firmada para el panel, freno a la
  fuerza bruta, HTML de publicaciones sin `innerHTML` (no se puede inyectar código).

## Requisitos

- Node.js 22.18 o superior (probado con 24) y pnpm 9.15.

## Arrancar en local

```bash
cd web
pnpm install
cp .env.example .env.local   # y pon una ADMIN_PASSWORD para probar el panel
pnpm dev
```

Abre http://localhost:3000. Sin `DATABASE_URL` se usa **PGlite** (PostgreSQL embebido en
`web/.data/pglite`): no hay que instalar nada. Las migraciones y la publicación inicial se cargan solas.

Producción en local: `pnpm build` y `pnpm start`.

## Base de datos

- Esquema: `web/lib/db/schema.ts` (Drizzle). Tras cambiarlo: `pnpm db:generate` crea la migración en
  `web/drizzle/`, que se aplica sola al arrancar.
- Tablas: `mensajes` y `publicaciones`.

## Variables de entorno

| Variable | Qué hace |
|---|---|
| `DATABASE_URL` | Cadena de Neon. Sin ella, PGlite local |
| `MODO_PROPUESTA` | `true` (por defecto): noindex + aviso. `false`: web publicable |
| `SITE_URL` | Dominio para canonical y sitemap (por defecto https://www.consultasa.es) |
| `ADMIN_PASSWORD` | Contraseña del panel. Sin ella, el panel está cerrado |
| `ADMIN_SECRET` | Firma de la sesión del panel (Render la genera) |
| `MAIL_TO`, `MAIL_FROM`, `SMTP_*` | Aviso por correo de cada mensaje (opcional) |

## Publicar

Ver [docs/publicar.md](docs/publicar.md): Neon (base de datos) + Render (web), gratis.
