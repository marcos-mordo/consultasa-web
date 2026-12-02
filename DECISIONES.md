# Decisiones

1. **Misma pila que Tasación Inmobiliaria**: Next.js 16 (servidor autónomo) en Docker sobre Render
   (Frankfurt) + PostgreSQL en Neon (Frankfurt) con Drizzle y postgres.js. PGlite en local para no
   instalar nada. Migraciones automáticas al arrancar.
2. **La base de datos guarda mensajes y publicaciones**, no las páginas de servicios: estas cambian
   poco, van en `web/lib/servicios.ts` y se generan estáticas (más rápidas, sin depender de la base).
3. **Panel `/admin` propio y mínimo** (contraseña + cookie firmada HMAC, 7 días) en lugar de un CMS:
   la web antigua cayó precisamente por un CMS sin mantener. Sin `ADMIN_PASSWORD`, el panel está cerrado.
4. **Publicaciones con formato sencillo** (párrafos, `##`, listas, negrita, enlaces) renderizado a
   React sin `innerHTML`: aunque alguien entre al panel, no puede inyectar scripts en la web pública.
5. **Mensajes siempre a la base de datos; correo opcional**. Si el SMTP falla, el mensaje no se
   pierde y el panel indica si se avisó por correo.
6. **Antispam sin captcha ni cookies**: campo trampa, tiempo mínimo de 3 s (si hay JavaScript) y
   5 envíos/10 min por IP. La IP se guarda como hash con sal, no en claro.
7. **Modo propuesta por defecto** (`MODO_PROPUESTA=true`): `noindex`, `X-Robots-Tag`, `robots.txt`
   bloqueando todo y franja visible. El servicio de Render se llama `consultasa-propuesta` y vive en
   `onrender.com`, no en un dominio que parezca oficial. Se desactiva con una variable al aprobarse.
8. **Redirecciones permanentes** de todas las URL de Joomla (`/index.php/...`) a las nuevas; las
   desconocidas, a la portada.
9. **Sin cookies para visitantes ni servicios de terceros**: fuentes autoalojadas con `next/font`,
   sin analítica ni mapas incrustados. No hace falta banner de cookies.
10. **Sin fotos de archivo**: la web antigua solo tenía una foto de Shutterstock (rascacielos) y no
    se ha descargado nada del servidor infectado. Diseño tipográfico con trama arquitectónica;
    las fotos reales (equipo, oficinas) quedan en PENDIENTES.
11. **Logotipo provisional** (monograma SVG). No se ha reutilizado el PNG del servidor comprometido.
12. **No se usa el logotipo de RICS**: tiene normas de uso propias; se nombran las credenciales en
    texto. Si el cliente tiene autorización y los ficheros oficiales, se puede añadir.
13. **Contenido normativo actualizado con prudencia**: se quitan las referencias derogadas (ver
    auditoría) sin añadir normas nuevas que el cliente no haya validado.
14. **Next.js 16.5.0**: la 16.4.2 de la plantilla tenía avisos de seguridad (GHSA-mfr8-8qww-v76h,
    GHSA-vc7v-qv4w-wrv8 y otros); `pnpm audit --prod` queda limpio con 16.5.0.
15. **Paleta**: azul marino y tinta (confianza, sector financiero) con latón como acento (firma
    profesional). Tipografías Source Serif 4 (títulos) e Inter (texto).
