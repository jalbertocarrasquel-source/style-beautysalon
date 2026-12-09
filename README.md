# AgendaStyle — Guía Rápida de Publicación (Perú)

Este paquete contiene los 3 archivos listos para subir a Internet gratis (Netlify Drop, Vercel o GitHub Pages):

1. `index.html`: **Enlace público para clientes** (solo muestra reservas; no tiene acceso al panel de propietaria).
2. `propietaria.html`: **Enlace privado para la estilista** (protegido con PIN; por defecto es `1234` y se puede cambiar dentro de Configuración).
3. `config.js`: Archivo central con la **hora oficial de Perú (`America/Lima`)** y la conexión a **Firebase Realtime Database**.

## Cómo activarlo en 3 pasos para que tu hermana lo pruebe en Perú

1. **Conectar la base de datos compartida (gratis):**
   - Entra a [Firebase Console](https://console.firebase.google.com/) y crea un proyecto.
   - Ve a **Compilación → Realtime Database**, crea la base de datos en **modo de prueba** y copia su URL (ejemplo: `https://mi-salon-default-rtdb.firebaseio.com`).
   - Abre `config.js` con cualquier editor de texto y pega esa URL dentro de `const FIREBASE_DB_URL = "TU_URL_AQUI";`.
2. **Subir la carpeta a Internet (gratis):**
   - Entra a [Netlify Drop](https://app.netlify.com/drop) (o Vercel / GitHub Pages) y arrastra la carpeta descomprimida con los archivos.
   - Te dará un enlace público inmediato (ejemplo: `https://agendastyle-salon.netlify.app`).
3. **Compartir los enlaces:**
   - **Para WhatsApp / Clientes:** `https://tu-enlace.netlify.app/`
   - **Para tu hermana (Propietaria):** `https://tu-enlace.netlify.app/propietaria.html` (PIN inicial: `1234`).