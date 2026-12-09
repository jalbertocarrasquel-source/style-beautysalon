# 💇‍♀️ AgendaStyle — Sistema de Reservas y Gestión para Salón de Belleza

Aplicación web ligera, responsiva y sin fricciones diseñada para que los clientes reserven citas desde un enlace directo (sin descargar apps ni crear cuentas) y la propietaria administre su agenda en tiempo real desde un panel privado protegido por PIN.

🔗 **Demo en vivo (Vista Cliente):** [jalbertocarrasquel-source.github.io/style-beautysalon](https://jalbertocarrasquel-source.github.io/style-beautysalon/)  
🔒 **Panel de Administración:** `/propietaria.html` *(Protegido por PIN)*

---

## ✨ Características Principales

### 📱 Vista Pública para Clientes (`index.html`)
* **Reserva sin registro:** Acceso directo desde enlaces compartidos en redes sociales o mensajería, sin necesidad de instalar aplicaciones ni crear cuentas.
* **Disponibilidad en tiempo real:** Tira de calendario de 14 días y cálculo automático de bloques horarios libres según la configuración del salón.
* **Flujo simplificado:** Selección opcional de servicio, elección de día/hora, ingreso de nombre (con teléfono opcional) y pantalla de confirmación inmediata con mensaje personalizable.
* **Diseño Mobile-First:** Interfaz adaptada para pantallas táctiles de teléfonos móviles.

### 🔐 Panel Privado de Propietaria (`propietaria.html`)
* **Acceso protegido por PIN:** Autenticación local antes de visualizar datos de clientes o modificar configuraciones.
* **Control de agenda:** Filtros rápidos (*Hoy*, *Mañana*, *Todas*) y gestión de estados de citas (*Pendiente*, *Completada*, *Cancelada*).
* **Bloqueo manual de disponibilidad:** Cierre de horas específicas o días completos por diligencias, descansos o eventos especiales.
* **Configuración dinámica:** Edición del nombre del salón, horario de apertura/cierre, duración de turnos, lista de servicios, PIN de seguridad y mensaje de confirmación para los clientes.
* **Alertas nativas del navegador:** Notificaciones de escritorio/móvil configurables con aviso previo antes de cada cita (30 minutos por defecto).

---

## 🛠️ Stack Tecnológico y Arquitectura

* **Frontend:** HTML5, JavaScript (Vanilla ES6+) y Tailwind CSS (vía CDN) para una carga instantánea sin procesos de compilación pesados.
* **Sincronización en la Nube:** Integración REST con **Firebase Realtime Database** (`config.js`) con respaldo automático en `localStorage` para operación offline o pruebas locales.
* **Localización:** Manejo explícito de zona horaria (`America/Lima`, UTC-5) para garantizar precisión en fechas y recordatorios sin importar la ubicación del servidor.
* **Despliegue:** Alojamiento estático continuo en **GitHub Pages** con HTTPS.

---

## 📂 Estructura del Proyecto

```text
style-beautysalon/
├── index.html          # Interfaz pública de reservas para clientes
├── propietaria.html    # Panel administrativo protegido por PIN
├── config.js           # Conexión a Firebase Realtime Database, zona horaria y estado base
└── README.md           # Documentación del proyecto
<img width="783" height="717" alt="6" src="https://github.com/user-attachments/assets/0cd5c169-2ec4-403f-a44a-71b297266dae" />
<img width="756" height="549" alt="5" src="https://github.com/user-attachments/assets/d80373ca-ddd6-473e-bc69-1ea690caebb0" />
<img width="796" height="674" alt="4" src="https://github.com/user-attachments/assets/c413ad2a-050f-4d28-8515-9e80d6a4a9cc" />
<img width="528" height="480" alt="3" src="https://github.com/user-attachments/assets/5c87a29d-dad4-4052-8b65-fd792a1ee5ef" />
<img width="613" height="548" alt="2" src="https://github.com/user-attachments/assets/74fd2cd2-0434-4d6b-a1d8-73a7bacd477c" />
<img width="561" height="855" alt="1" src="https://github.com/user-attachments/assets/cbc95d8e-b0d1-46b5-a019-2c78ab4f3742" />
