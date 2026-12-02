# Publicar la web: Neon + Render

Coste de la propuesta: **0 €**, sin tarjeta.

| Pieza | Servicio | Notas |
|---|---|---|
| Web | **Render**, plan *Free*, Frankfurt | Se duerme tras 15 min sin visitas y tarda ~1 min en despertar |
| Base de datos | **Neon**, plan *Free*, Frankfurt | PostgreSQL de 0,5 GB que no caduca (la web usa unos pocos MB) |

La configuración de Render está en `render.yaml` (Blueprint) y la imagen en `web/Dockerfile`.

## Paso 0: el código en GitHub

Render despliega desde un repositorio de GitHub. Repositorio **privado** en la cuenta
`marcos-mordo` con todo el contenido de esta carpeta (el `.gitignore` ya excluye `.env`, `.data`,
`node_modules` y `.next`).

## Paso 1: base de datos en Neon

1. Entra en <https://neon.tech> → *Sign up* → **Continue with GitHub**.
2. Crea un proyecto: nombre `consultasa`, PostgreSQL 17, región **AWS Europe Central 1 (Frankfurt)**.
3. En el panel del proyecto, pulsa **Connect**, **desactiva «Connection pooling»** y copia la cadena de
   conexión (empieza por `postgresql://`). Es la clave de la base de datos: solo para el paso 2.

## Paso 2: la web en Render

1. Entra en <https://render.com> → **GitHub** (cuenta `marcos-mordo`).
2. **New → Blueprint** y conecta el repositorio de Consultasa.
3. Render lee `render.yaml` y pide dos valores:
   - `DATABASE_URL`: la cadena de Neon del paso 1.
   - `ADMIN_PASSWORD`: la contraseña del panel `/admin`, larga y difícil de adivinar.
4. Pulsa **Apply**. Render construye la imagen (unos minutos la primera vez). Las tablas y la
   publicación inicial se crean solas al arrancar.
5. La dirección aparece en el servicio `consultasa-propuesta`, del tipo
   `https://consultasa-propuesta-xxxx.onrender.com`. Debe verse la franja «Propuesta de rediseño».

Cada `git push` a `main` vuelve a desplegar la web.

### Comprobar

- `https://…onrender.com/api/health` → `{"ok":true}` (web y base de datos responden).
- Enviar un mensaje desde **Contacto** y verlo en `/admin`.

### Aviso por correo (opcional)

En Render → servicio → **Environment**, añade `MAIL_TO` (p. ej. info@consultasa.es), `MAIL_FROM`,
`SMTP_HOST`, `SMTP_PORT` (587), `SMTP_SECURE` (`tls`), `SMTP_USER` y `SMTP_PASS` con los datos del
correo de la empresa. Sin ellos, los mensajes solo se ven en `/admin` (el panel lo avisa).

## Paso 3 (cuando el cliente apruebe): pasar a consultasa.es

1. Render: cambiar el plan a **Starter** (unos 7 $/mes) para que la web no se duerma. Una web
   comercial que tarda un minuto en abrir pierde clientes.
2. Render → **Environment**: `MODO_PROPUESTA=false` → *Save, rebuild and deploy*. Quita el aviso,
   el `noindex` y abre `robots.txt` con el sitemap.
3. Render → **Settings → Custom Domains**: añadir `www.consultasa.es` y `consultasa.es`, y crear en el
   DNS del dominio los registros que indique Render (CNAME para `www`, A/ALIAS para la raíz). El
   certificado HTTPS es automático.
4. **Apagar el hosting antiguo** (está infectado) en cuanto el DNS apunte a Render.
5. Google Search Console: comprobar que el dominio no está marcado como peligroso, enviar
   `https://www.consultasa.es/sitemap.xml` y, si hubiera aviso de malware, solicitar la revisión.
