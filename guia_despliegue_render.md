# Guía de Despliegue en Render (Angular, Spring Boot y PostgreSQL)

Esta guía describe el procedimiento paso a paso para desplegar tu aplicación en **Render**. Hemos preparado la configuración de ambos proyectos para que se conecten de forma segura y sin problemas de CORS.

---

## 📋 Resumen del Despliegue

El despliegue consta de 3 partes principales:
1. **Base de Datos**: PostgreSQL en Render (ya creada).
2. **Backend (Spring Boot)**: Desplegado como **Web Service** usando **Docker**.
3. **Frontend (Angular)**: Desplegado como **Static Site** usando **Node/Angular Build**.

---

## 🛠️ Paso 1: Configurar la Base de Datos PostgreSQL
Dado que ya cuentas con una base de datos PostgreSQL en Render, asegúrate de tener a mano los siguientes datos que obtienes desde la sección **External Database URL** e **Internal Database URL** en tu panel de Render:
- **Host interno** (ej. `dpg-d80pa577f7vs73d3o2p0-a.oregon-postgres.render.com`)
- **Base de datos** (ej. `instituto_p8kr`)
- **Usuario** (ej. `root`)
- **Contraseña** (ej. `6Fwi8nn8PFmHQP195VmX2i2gSLLg9dT0`)

> [!IMPORTANT]
> Hemos actualizado tu archivo `application-pro.yaml` para usar variables de entorno con valores por defecto. La URL de conexión ahora lleva el prefijo obligatorio `jdbc:postgresql://` para evitar errores de inicio en Java.

---

## 🚀 Paso 2: Desplegar el Backend (Spring Boot)

El backend cuenta con un `Dockerfile` en su raíz. Utilizaremos este Dockerfile para desplegar en Render de manera sencilla y optimizada.

1. Ve a tu panel de **Render** y haz clic en **New +** > **Web Service**.
2. Conecta tu repositorio de GitHub del **Backend** (`daweb_ies`).
3. Configura los siguientes parámetros:
   - **Name**: `daweb-ies` (o el nombre que prefieras).
   - **Environment / Runtime**: **Docker** (Render detectará automáticamente el archivo `Dockerfile`).
   - **Branch**: `main` (o la rama donde tengas tu código).
4. Despliega hacia abajo hasta la sección **Environment Variables** y añade las siguientes variables:
   
   | Clave (Key) | Valor (Value) | Descripción |
   | :--- | :--- | :--- |
   | `DB_URL` | `jdbc:postgresql://dpg-d80pa577f7vs73d3o2p0-a.oregon-postgres.render.com/instituto_p8kr` | URL de la BD con prefijo `jdbc:` (usa la URL interna si el backend y la BD están en la misma región de Render). |
   | `DB_USERNAME` | `root` | Tu usuario de base de datos. |
   | `DB_PASSWORD` | `6Fwi8nn8PFmHQP195VmX2i2gSLLg9dT0` | Tu contraseña de base de datos. |

5. Haz clic en **Create Web Service**. 
   - Render construirá la imagen Docker automáticamente y levantará el servidor en el puerto `8080`.

---

## 🎨 Paso 3: Desplegar el Frontend (Angular)

El frontend se compilará en producción y se servirá como un sitio web estático ultra rápido.

1. En el panel de **Render**, haz clic en **New +** > **Static Site**.
2. Conecta tu repositorio de GitHub del **Frontend** (`daweb_ies_fronted`).
3. Configura los siguientes parámetros:
   - **Name**: `daweb-ies-frontend` (o el nombre que desees).
   - **Branch**: `main`.
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist/daweb-ies-frontend/browser`

> [!WARNING]
> Dado que Angular es una SPA (Single Page Application), necesitas configurar una regla de redirección para evitar que la página devuelva un error `404 Not Found` cuando el usuario recargue el navegador en una ruta específica (como `/alumnos` o `/matriculas`).

4. Ve a la pestaña **Redirects/Rewrites** del servicio estático en Render y añade una regla:
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Action**: `Rewrite`

5. Haz clic en **Create Static Site**.

---

## 🔗 Paso 4: Configuración de Entornos e Intercambio de URLs

- **CORS Solucionado**: Hemos cambiado las anotaciones `@CrossOrigin(origins = "http://localhost:4200")` a `@CrossOrigin("*")` en tus controladores (`AlumnoController` y `ProfesorController`) para que el backend acepte llamadas desde la URL pública de tu frontend en Render.
- **Detección de Producción**: Hemos configurado `angular.json` para que reemplace `enviroment.ts` con `enviroment.prod.ts` al compilar. Esto asegura que en producción tu Angular apunte automáticamente a `https://daweb-ies.onrender.com`.

---

## 📝 Lista de Verificación (Checklist)

- [ ] Has subido ambos proyectos a repositorios independientes de GitHub.
- [ ] Has verificado que tu base de datos PostgreSQL de Render está activa y acepta conexiones.
- [ ] Has creado el **Web Service (Docker)** para el Backend con las variables `DB_URL`, `DB_USERNAME` y `DB_PASSWORD`.
- [ ] Has creado el **Static Site** para el Frontend con el directorio de publicación `dist/daweb-ies-frontend/browser`.
- [ ] Has añadido la regla de **Rewrite** (`/*` -> `/index.html`) en la sección Redirects/Rewrites de tu Static Site.
