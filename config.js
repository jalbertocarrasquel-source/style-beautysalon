// =========================================================================
// CONFIGURACIÓN COMPARTIDA Y CONEXIÓN A LA NUBE (FIREBASE REALTIME DATABASE)
// =========================================================================
// 1. Crea un proyecto gratis en https://console.firebase.google.com
// 2. Ve a "Compilación -> Realtime Database" y crea una base de datos en modo prueba.
// 3. Pega debajo la URL de tu base de datos (sin barra final), por ejemplo:
//    const FIREBASE_DB_URL = "https://tu-proyecto-default-rtdb.firebaseio.com";
//
// Mientras esté vacío "", la aplicación funcionará en modo local de prueba.

const FIREBASE_DB_URL = "https://agenda-style-e94de-default-rtdb.firebaseio.com/";
const LOCAL_STORAGE_KEY = "agendastyle_peru_v1";

function isCloudEnabled() {
  return typeof FIREBASE_DB_URL === "string" && FIREBASE_DB_URL.trim().startsWith("https://");
}

// --- HORA LOCAL DE PERÚ (America/Lima, UTC-5) ---
function getPeruNow() {
  const now = new Date();
  const peruString = now.toLocaleString("en-US", { timeZone: "America/Lima" });
  return new Date(peruString);
}

function getPeruDateWithOffset(offsetDays) {
  const d = getPeruNow();
  d.setDate(d.getDate() + offsetDays);
  return d;
}

function formatDateISO(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatHumanDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });
}

// --- ESTADO INICIAL POR DEFECTO ---
function getDefaultAgendaState() {
  return {
    settings: {
      salonName: "AgendaStyle Salón",
      ownerPin: "1234",
      confirmMessage: "¡Reserva confirmada! Nos vemos pronto.",
      openHour: 9,
      closeHour: 19,
      slotMinutes: 60,
      reminderMinutes: 30,
      closedWeekdays: [0], // Domingo cerrado por defecto
      services: [
        "Corte de cabello",
        "Cepillado y planchado",
        "Tinte / Color",
        "Alisado / Keratina",
        "Manicura y pedicura"
      ]
    },
    appointments: [
      {
        id: "apt-demo-1",
        date: formatDateISO(getPeruDateWithOffset(0)),
        time: "15:00",
        clientName: "Camila Quispe",
        clientPhone: "",
        service: "Cepillado y planchado",
        status: "pendiente",
        notified: false
      }
    ],
    blocks: []
  };
}

function normalizeState(raw) {
  const def = getDefaultAgendaState();
  if (!raw || typeof raw !== "object") return def;
  const settings = { ...def.settings, ...(raw.settings || {}) };
  if (!Array.isArray(settings.closedWeekdays)) settings.closedWeekdays = [0];
  if (!Array.isArray(settings.services) || settings.services.length === 0) {
    settings.services = [...def.settings.services];
  }
  return {
    settings,
    appointments: Array.isArray(raw.appointments) ? raw.appointments : [],
    blocks: Array.isArray(raw.blocks) ? raw.blocks : []
  };
}

// --- LECTURA Y ESCRITURA EN LA NUBE O LOCAL ---
async function fetchSharedState() {
  if (isCloudEnabled()) {
    try {
      const res = await fetch(`${FIREBASE_DB_URL.replace(/\/$/, "")}/agendastyle.json`);
      if (res.ok) {
        const data = await res.json();
        if (data) {
          const normalized = normalizeState(data);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(normalized));
          return normalized;
        } else {
          // Inicializar la nube por primera vez
          const initial = getDefaultAgendaState();
          await saveSharedState(initial);
          return initial;
        }
      }
    } catch (err) {
      console.warn("Error leyendo Firebase, usando respaldo local:", err);
    }
  }

  try {
    const localRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return localRaw ? normalizeState(JSON.parse(localRaw)) : getDefaultAgendaState();
  } catch (e) {
    return getDefaultAgendaState();
  }
}

async function saveSharedState(newState) {
  const normalized = normalizeState(newState);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(normalized));

  if (isCloudEnabled()) {
    try {
      await fetch(`${FIREBASE_DB_URL.replace(/\/$/, "")}/agendastyle.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(normalized)
      });
    } catch (err) {
      console.error("Error guardando en Firebase:", err);
    }
  }
}