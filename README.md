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
## Capturas de Pantalla

### 1. Vista del Cliente: Reserva de Cita
Formulario público en 4 pasos donde la clienta elige el servicio, consulta los días y horas disponibles en tiempo real y registra sus datos básicos para agendar.
![Vista de reserva de cita](assets/1.png)

### 2. Confirmación Automática de Reserva
Pantalla de confirmación inmediata tras agendar, mostrando el estado sincronizado, el resumen de la cita (cliente, fecha, hora y servicio) y la opción para registrar otra reserva.
![Confirmación de reserva](assets/2.png)

### 3. Acceso al Panel Privado (PIN)
Pantalla de autenticación mediante PIN de seguridad para proteger el acceso administrativo de la propietaria.
![Acceso al panel privado con PIN](assets/3.png)

### 4. Panel de Administración: Gestión de Citas
Vista principal de administración con filtros por fecha (`Hoy`, `Mañana`, `Todas`), alertas de recordatorio y acciones rápidas para marcar cada cita como **Completada** o **Cancelar**.
![Panel de gestión de citas](assets/4.png)

### 5. Bloqueo Manual de Disponibilidad
Herramienta para cerrar turnos específicos o días completos por motivos personales o feriados, evitando que aparezcan disponibles en la vista pública.
![Bloqueo manual de disponibilidad](assets/5.png)

### 6. Configuración General del Salón
Panel de ajustes para personalizar el nombre del negocio, PIN de acceso, mensaje de confirmación, horario de apertura/cierre, duración de turnos, tiempo de aviso previo y catálogo de servicios.
![Configuración general del salón](assets/6.png)
