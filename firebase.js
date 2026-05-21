// Función utilitaria para resetear todos los campos de un formulario (input, select, textarea)
function resetFormFields(form) {
  if (!form) return;
  form.reset?.();
  // Limpiar selects manualmente (por si no lo hace reset)
  form.querySelectorAll('select').forEach(sel => sel.value = '');
  // Limpiar textareas
  form.querySelectorAll('textarea').forEach(txt => txt.value = '');
}
// ─── WIZARD EDICIÓN TRABAJO EN CASA ───────────────────────────
// Mostrar wizard y cargar datos
window.showEditWorkhomeWizard = async function(docId) {
  // Mostrar el wizard y ocultar otros formularios/listas
  document.getElementById("workhome-edit-wizard").classList.remove("hidden");
  document.getElementById("workhome-list-view").classList.add("hidden");
  // Cargar datos del documento
  const docRef = doc(db, "trabajo_casa", docId);
  const snap = await getDoc(docRef);
  if (!snap.exists()) {
    toast("No se encontró la solicitud.", "error");
    return;
  }
  const data = snap.data();
  document.getElementById("edit-workhome-identification").value = data.cedula || "";
  document.getElementById("edit-workhome-fullname").value = data.nombre || "";
  document.getElementById("edit-workhome-request-date").value = data.fechaSolicitud || "";
  document.getElementById("edit-workhome-motivo").value = data.motivo || "";
  // Estado solo visible para admin
  const userRole = sessionStorage.getItem("userRole");
  const estadoSel = document.getElementById("edit-workhome-estado");
  if (userRole === "Administrador") {
    estadoSel.classList.remove("hidden");
    estadoSel.value = data.estado || "pendiente";
  } else {
    estadoSel.classList.add("hidden");
  }
  // Cargar archivos relacionados (solo 1 por ahora: soporteUrl)
  const filesTbody = document.getElementById("workhome-files-table-body");
  filesTbody.innerHTML = "";
  if (data.soporteUrl) {
    filesTbody.innerHTML = `<tr><td class='px-4 py-2'>Soporte PDF</td><td class='px-4 py-2 space-x-2'><a href='${data.soporteUrl}' target='_blank' class='text-blue-600 underline'>Ver</a><button class='text-red-600 file-delete-btn' data-docid='${docId}' data-type='soporteUrl'>Eliminar</button></td></tr>`;
  } else {
    filesTbody.innerHTML = `<tr><td colspan='2' class='px-4 py-2 text-slate-400'>No hay archivos relacionados.</td></tr>`;
  }
  // Guardar docId en el form para referencia
  document.getElementById("workhome-edit-form").setAttribute("data-docid", docId);
  // Mostrar pestaña info por defecto
  document.getElementById("wizard-info-tab").classList.remove("hidden");
  document.getElementById("wizard-files-tab").classList.add("hidden");
  document.getElementById("tab-edit-info").classList.add("border-blue-500");
  document.getElementById("tab-edit-files").classList.remove("border-blue-500");
};

// Cambiar pestañas
document.getElementById("tab-edit-info")?.addEventListener("click", function() {
  document.getElementById("wizard-info-tab").classList.remove("hidden");
  document.getElementById("wizard-files-tab").classList.add("hidden");
  this.classList.add("border-blue-500");
  document.getElementById("tab-edit-files").classList.remove("border-blue-500");
});
document.getElementById("tab-edit-files")?.addEventListener("click", function() {
  document.getElementById("wizard-info-tab").classList.add("hidden");
  document.getElementById("wizard-files-tab").classList.remove("hidden");
  this.classList.add("border-blue-500");
  document.getElementById("tab-edit-info").classList.remove("border-blue-500");
});

// Cancelar edición
document.getElementById("btn-cancel-edit-workhome")?.addEventListener("click", function() {
  document.getElementById("workhome-edit-wizard").classList.add("hidden");
  document.getElementById("workhome-list-view").classList.remove("hidden");
});

// Guardar cambios (solo info básica y estado si es admin)
document.getElementById("workhome-edit-form")?.addEventListener("submit", async function(e) {
  e.preventDefault();
  const docId = this.getAttribute("data-docid");
  const cedula = document.getElementById("edit-workhome-identification").value.trim();
  const nombre = document.getElementById("edit-workhome-fullname").value.trim();
  const fechaSolicitud = document.getElementById("edit-workhome-request-date").value;
  const motivo = document.getElementById("edit-workhome-motivo").value;
  const userRole = sessionStorage.getItem("userRole");
  let updateData = { cedula, nombre, fechaSolicitud, motivo };
  if (userRole === "Administrador") {
    updateData.estado = document.getElementById("edit-workhome-estado").value;
  }
  try {
    await updateDoc(doc(db, "trabajo_casa", docId), updateData);
    toast("Cambios guardados.", "success");
    document.getElementById("workhome-edit-wizard").classList.add("hidden");
    document.getElementById("workhome-list-view").classList.remove("hidden");
    await cargarWorkhome();
  } catch (e) {
    toast("Error al guardar cambios.", "error");
    console.error(e);
  }
});

// Eliminar archivo relacionado (soporteUrl)
document.getElementById("workhome-files-table-body")?.addEventListener("click", async function(e) {
  const btn = e.target.closest(".file-delete-btn");
  if (btn) {
    const docId = btn.getAttribute("data-docid");
    const type = btn.getAttribute("data-type");
    if (confirm("¿Seguro que deseas eliminar este archivo?")) {
      let update = {};
      update[type] = "";
      try {
        await updateDoc(doc(db, "trabajo_casa", docId), update);
        toast("Archivo eliminado.", "success");
        window.showEditWorkhomeWizard(docId); // recargar wizard
      } catch (e) {
        toast("Error al eliminar archivo.", "error");
      }
    }
  }
});

// Agregar archivo desde wizard (abre input y sube a Cloudinary)
document.getElementById("btn-add-file-edit-workhome")?.addEventListener("click", function() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "application/pdf";
  input.onchange = async function() {
    const file = this.files[0];
    if (!file) return;
    const docId = document.getElementById("workhome-edit-form").getAttribute("data-docid");
    toast("Subiendo archivo a Cloudinary...", "info");
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "edo_Archivos");
    const res = await fetch("https://api.cloudinary.com/v1_1/diykxpt4o/auto/upload", {
      method: "POST",
      body: formData
    });
    const data = await res.json();
    if (res.ok && data.secure_url) {
      await updateDoc(doc(db, "trabajo_casa", docId), { soporteUrl: data.secure_url });
      toast("Archivo subido y guardado.", "success");
      window.showEditWorkhomeWizard(docId);
    } else {
      let msg = data.error && data.error.message ? data.error.message : "No se pudo subir el archivo.";
      toast("Error Cloudinary: " + msg, "error");
    }
  };
  input.click();
});
// ╔══════════════════════════════════════════════════════════════╗
// ║          firebase.js — EDIFICACIONES DE OCCIDENTE S.A.S.    ║
// ║  Autenticación + CRUD completo para todos los módulos        ║
// ╚══════════════════════════════════════════════════════════════╝

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  doc,
  where,
  deleteDoc,
  updateDoc,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ─── CONFIGURACIÓN FIREBASE ─────────────────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyArJIgPueMhsaXLWT5hdrotlnq_Vf4hk7g",
  authDomain: "bd-edo.firebaseapp.com",
  projectId: "bd-edo",
  storageBucket: "bd-edo.firebasestorage.app",
  messagingSenderId: "95825200546",
  appId: "1:95825200546:web:18698c73d50aab9d761efb",
  measurementId: "G-CMY22K6JE4"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);

// ─── HELPER: mostrar toast de notificación ───────────────────────
function toast(msg, tipo = "success") {
  let t = document.getElementById("fb-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "fb-toast";
    t.style.cssText = `
      position:fixed;bottom:24px;right:24px;z-index:9999;
      padding:12px 20px;border-radius:12px;font-size:14px;
      font-family:Inter,sans-serif;font-weight:600;
      box-shadow:0 8px 24px rgba(0,0,0,0.15);
      transition:opacity 0.4s;pointer-events:none;
    `;
    document.body.appendChild(t);
  }
  t.style.background = tipo === "success" ? "#22c55e" : tipo === "error" ? "#ef4444" : "#3b82f6";
  t.style.color = "#fff";
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.style.opacity = "0"; }, 3000);
}

// ─── HELPER: botón de guardar con loading ───────────────────────
function setBtnLoading(btnId, loading, textoOriginal = "Guardar") {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = loading ? "Guardando..." : textoOriginal;
}

// ─── HELPER: fila de tabla de empleados ─────────────────────────
function filaEmpleado(id, e) {
  const esActivo = e.estado === "activo";
  const badgeClass = esActivo ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-700";
  const badgeLabel = esActivo ? "Activo" : "Inactivo";
  return `
  <tr class="hover:bg-slate-50 transition" data-id="${id}" data-status="${e.estado}" data-city="${(e.ciudad||"").toLowerCase()}">
      <td class="px-4 py-3 font-semibold">${e.cedula || ""}</td>
      <td class="px-4 py-3">${e.nombre || ""}</td>
      <td class="px-4 py-3">${e.fechaCumpleanos || ""}</td>
      <td class="px-4 py-3"><span class="px-3 py-1 rounded-full font-semibold ${badgeClass}">${badgeLabel}</span></td>
      <td class="px-4 py-3">${e.ciudad || ""}</td>
      <td class="px-4 py-3">${e.ultimaActualizacion || ""}</td>
      <td class="px-4 py-3 space-x-3 text-slate-600">
        <button class="hover:text-blue-600 employee-edit-btn" data-id="${id}"><i class="fa-solid fa-pen"></i></button>
        <button class="hover:text-red-600 employee-delete-btn" data-employee-name="${e.nombre}" data-employee-id="${id}"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`;
}

// ─── HELPER: fila de examen ──────────────────────────────────────
function filaExamen(id, e) {
  const badges = {
    completado: "bg-emerald-100 text-emerald-700",
    pendiente:  "bg-amber-100 text-amber-700",
    "en-proceso": "bg-blue-100 text-blue-700",
    vencido:    "bg-red-100 text-red-700"
  };
  const badgeClass = badges[e.estado] || "bg-slate-200 text-slate-700";
  const badgeLabel = (e.estado||"").charAt(0).toUpperCase() + (e.estado||"").slice(1).replace("-", " ");
  return `
    <tr class="hover:bg-slate-50 transition" data-id="${id}" data-status="${e.estado}" data-type="${(e.tipo||"").toLowerCase()}">
      <td class="px-4 py-3 font-semibold">${e.cedula || ""}</td>
      <td class="px-4 py-3">${e.nombre || ""}</td>
      <td class="px-4 py-3">${e.fechaRealizacion || ""}</td>
      <td class="px-4 py-3"><span class="px-3 py-1 rounded-full font-semibold ${badgeClass}">${badgeLabel}</span></td>
      <td class="px-4 py-3">${e.tipo || ""}</td>
      <td class="px-4 py-3">${e.fechaRegistro || ""}</td>
      <td class="px-4 py-3 space-x-3 text-slate-600">
        <button class="hover:text-blue-600 exam-edit-btn" data-id="${id}"><i class="fa-solid fa-pen"></i></button>
        <button class="hover:text-red-600 exam-delete-btn" data-exam-name="${e.nombre}" data-exam-id="${id}"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`;
}

// ─── HELPER: fila de dotación ────────────────────────────────────
function filaDotacion(id, e) {
  return `
    <tr class="hover:bg-slate-50 transition" data-id="${id}" data-prenda="${(e.prenda||"").toLowerCase()}" data-talla="${(e.talla||"").toLowerCase()}">
      <td class="px-4 py-3 font-semibold">${e.cedula || ""}</td>
      <td class="px-4 py-3">${e.nombre || ""}</td>
      <td class="px-4 py-3">${e.fechaEntrega || ""}</td>
      <td class="px-4 py-3">${e.prenda || ""}</td>
      <td class="px-4 py-3">${e.talla || ""}</td>
      <td class="px-4 py-3">${e.observaciones || ""}</td>
      <td class="px-4 py-3 space-x-3 text-slate-600">
        <button class="hover:text-blue-600 dotacion-edit-btn" data-id="${id}"><i class="fa-solid fa-pen"></i></button>
        <button class="hover:text-red-600 dotacion-delete-btn" data-dotacion-name="${e.nombre}" data-dotacion-id="${id}"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`;
}

// ─── HELPER: fila trabajo en casa ────────────────────────────────
function filaWorkhome(id, e) {
  const badges = {
    aprobado:    "bg-emerald-100 text-emerald-700",
    desaprobado: "bg-slate-200 text-slate-700",
    pendiente:   "bg-amber-100 text-amber-700"
  };
  const badgeClass = badges[e.estado] || "bg-slate-200 text-slate-700";
  const badgeLabel = (e.estado||"").charAt(0).toUpperCase() + (e.estado||"").slice(1);
  return `
    <tr class="hover:bg-slate-50 transition" data-id="${id}" data-motivo="${(e.motivo||"").toLowerCase()}" data-estado="${e.estado}">
      <td class="px-4 py-3 font-semibold">${e.cedula || ""}</td>
      <td class="px-4 py-3">${e.nombre || ""}</td>
      <td class="px-4 py-3">${e.fechaSolicitud || ""}</td>
      <td class="px-4 py-3">${e.motivo || ""}</td>
      <td class="px-4 py-3"><span class="px-3 py-1 rounded-full font-semibold ${badgeClass}">${badgeLabel}</span></td>
      <td class="px-4 py-3">${e.fechaRegistro || ""}</td>
      <td class="px-4 py-3 space-x-3 text-slate-600">
        <button class="hover:text-blue-600 workhome-edit-btn" data-id="${id}"><i class="fa-solid fa-pen"></i></button>
        <button class="hover:text-red-600 workhome-delete-btn" data-workhome-name="${e.nombre}" data-workhome-id="${id}"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`;
}

// ─── HELPER: fila usuario ────────────────────────────────────────
function filaUsuario(id, e) {
  const badges = {
    activo:    "bg-emerald-100 text-emerald-700",
    inactivo:  "bg-slate-200 text-slate-700",
    bloqueado: "bg-red-100 text-red-700"
  };
  const badgeClass = badges[e.estado] || "bg-slate-200 text-slate-700";
  const badgeLabel = (e.estado||"").charAt(0).toUpperCase() + (e.estado||"").slice(1);
  return `
    <tr class="hover:bg-slate-50 transition" data-id="${id}" data-status="${e.estado}">
      <td class="px-4 py-3 font-semibold">${e.email || ""}</td>
      <td class="px-4 py-3">${e.nombre || ""}</td>
      <td class="px-4 py-3"><span class="px-3 py-1 rounded-full font-semibold ${badgeClass}">${badgeLabel}</span></td>
      <td class="px-4 py-3">${e.fechaRegistro || ""}</td>
      <td class="px-4 py-3 space-x-3 text-slate-600">
        <button class="hover:text-blue-600 user-edit-btn" data-id="${id}"><i class="fa-solid fa-pen"></i></button>
        <button class="hover:text-red-600 user-delete-btn" data-user-name="${e.nombre}" data-user-email="${id}"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`;
}

// ─── CARGA DE TABLAS ─────────────────────────────────────────────
async function cargarEmpleados() {
  const tbody = document.getElementById("employees-table-body");
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="7" class="text-center py-6 text-slate-400"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Cargando...</td></tr>`;
  try {
    const snap = await getDocs(query(collection(db, "empleados"), orderBy("nombre")));
    
    tbody.innerHTML = snap.empty
      ? `<tr><td colspan="7" class="text-center py-6 text-slate-400">No hay empleados registrados.</td></tr>`
      : snap.docs.map(d => filaEmpleado(d.id, d.data())).join("");
    if (window.ui) window.ui.applyEmployeesFilter();
    actualizarDashboard();
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-6 text-red-400">Error al cargar datos.</td></tr>`;
    console.error(e);
  }
}

async function cargarExamenes() {
  const tbody = document.getElementById("exams-table-body");
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="7" class="text-center py-6 text-slate-400"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Cargando...</td></tr>`;
  try {
    const snap = await getDocs(query(collection(db, "examenes"), orderBy("nombre")));
    tbody.innerHTML = snap.empty
      ? `<tr><td colspan="7" class="text-center py-6 text-slate-400">No hay exámenes registrados.</td></tr>`
      : snap.docs.map(d => filaExamen(d.id, d.data())).join("");
    if (window.ui) window.ui.applyExamsFilter();
    actualizarDashboard();
  } catch (e) {
    console.error(e);
  }
}

async function cargarDotacion() {
  const tbody = document.getElementById("dotacion-table-body");
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="7" class="text-center py-6 text-slate-400"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Cargando...</td></tr>`;
  try {
    const snap = await getDocs(query(collection(db, "dotacion"), orderBy("nombre")));
    tbody.innerHTML = snap.empty
      ? `<tr><td colspan="7" class="text-center py-6 text-slate-400">No hay dotaciones registradas.</td></tr>`
      : snap.docs.map(d => filaDotacion(d.id, d.data())).join("");
    if (window.ui) window.ui.applyDotacionFilter();
    actualizarDashboard();
  } catch (e) {
    console.error(e);
  }
}

async function cargarWorkhome() {
  const tbody = document.getElementById("workhome-table-body");
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="7" class="text-center py-6 text-slate-400"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Cargando...</td></tr>`;
  try {
    const snap = await getDocs(query(collection(db, "trabajo_casa"), orderBy("nombre")));
    tbody.innerHTML = snap.empty
      ? `<tr><td colspan="7" class="text-center py-6 text-slate-400">No hay solicitudes registradas.</td></tr>`
      : snap.docs.map(d => filaWorkhome(d.id, d.data())).join("");
    if (window.ui) window.ui.applyWorkhomeFilter();
    actualizarDashboard();
  } catch (e) {
    console.error(e);
  }
}

async function cargarUsuarios() {
  const tbody = document.getElementById("users-table-body");
  if (!tbody) return;
  tbody.innerHTML = `<tr><td colspan="5" class="text-center py-6 text-slate-400"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Cargando...</td></tr>`;
  try {
    const snap = await getDocs(query(collection(db, "usuarios"), orderBy("nombre")));
    tbody.innerHTML = snap.empty
      ? `<tr><td colspan="5" class="text-center py-6 text-slate-400">No hay usuarios registrados.</td></tr>`
      : snap.docs.map(d => filaUsuario(d.id, d.data())).join("");
    if (window.ui) window.ui.applyUsersFilter();
  } catch (e) {
    console.error(e);
  }
}

// ─── DASHBOARD: actualizar contadores ───────────────────────────
async function actualizarDashboard() {
  try {
    const [empSnap, dotSnap, exSnap, whSnap] = await Promise.all([
      getDocs(collection(db, "empleados")),
      getDocs(collection(db, "dotacion")),
      getDocs(collection(db, "examenes")),
      getDocs(collection(db, "trabajo_casa"))
    ]);

    const totalEmp = empSnap.size;
    const totalDot = dotSnap.size;
    const examVencidos = exSnap.docs.filter(d => d.data().estado === "vencido").length;
    const whSinAutorizar = whSnap.docs.filter(d => d.data().estado === "pendiente").length;

    const cards = document.querySelectorAll("#page-dashboard .card-soft p.text-3xl");
    if (cards[0]) cards[0].textContent = totalEmp;
    if (cards[1]) cards[1].textContent = totalDot;
    if (cards[2]) cards[2].textContent = examVencidos;
    if (cards[3]) cards[3].textContent = whSinAutorizar;
  } catch (e) {
    console.warn("No se pudo actualizar el dashboard:", e.message);
  }
}

// ─── GUARDAR O EDITAR EMPLEADO ───────────────────────────────
async function guardarEmpleado() {
  // 1. Obtener los valores del DOM
  const cedula       = document.getElementById("employee-identification")?.value.trim();
  const nombre       = document.getElementById("employee-fullname")?.value.trim();
  const cumple       = document.getElementById("employee-birthdate")?.value;
  const genero       = document.getElementById("employee-gender")?.value;
  const area         = document.getElementById("employee-area")?.value;
  const cargo        = document.getElementById("employee-position")?.value;
  const ciudad       = document.getElementById("employee-city")?.value.trim();
  const fechaIngreso = new Date().toISOString().split("T")[0];
  const form         = document.getElementById("employee-form");
  const editId       = form?.getAttribute("data-edit-id");

  // 2. Validación básica de campos vacíos
  if (!cedula || !nombre || !ciudad) {
    toast("Completa los campos obligatorios: Identificación, Nombre y Ciudad.", "error");
    return;
  }

  setBtnLoading("btn-save-employee-form", true);

  try {
    if (editId) {
      // EDICIÓN: actualizar documento existente
      const docRef = doc(db, "empleados", editId);
      await updateDoc(docRef, {
        cedula,
        nombre,
        fechaCumpleanos: cumple,
        genero,
        area,
        cargo,
        ciudad,
        ultimaActualizacion: new Date().toISOString().split("T")[0]
      });
      toast("✅ Empleado actualizado correctamente.");
    } else {
      // NUEVO: validar que no exista y crear
      const q = query(collection(db, "empleados"), where("cedula", "==", cedula));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        toast("❌ Error: Ya existe un empleado registrado con la cédula " + cedula, "error");
        setBtnLoading("btn-save-employee-form", false);
        return;
      }
      await addDoc(collection(db, "empleados"), {
        cedula,
        nombre,
        fechaCumpleanos: cumple,
        genero,
        area,
        cargo,
        ciudad,
        fechaIngreso,
        estado: "activo",
        ultimaActualizacion: new Date().toISOString().split("T")[0],
        cloudinaryFolder: `empleados/${cedula}`
      });
      toast("✅ Empleado guardado correctamente.");
    }

    // Limpiar formulario
    if (form) {
      form.reset();
      form.removeAttribute("data-edit-id");
      const selects = document.querySelectorAll("#employee-form select");
      selects.forEach(select => {
        select.selectedIndex = 0;
      });
    }
    document.getElementById("employee-identification").value = "";
    document.getElementById("employee-fullname").value = "";
    document.getElementById("employee-birthdate").value = "";
    document.getElementById("employee-city").value = "";

    // Actualizar UI
    await cargarEmpleados();
    if (window.ui) window.ui.showEmployeesList();
  } catch (e) {
    toast("Error al guardar el empleado.", "error");
    console.error("Detalle del error:", e);
  } finally {
    setBtnLoading("btn-save-employee-form", false);
  }
}

// ─── ELIMINAR EMPLEADO ───────────────────────────────────────────
async function eliminarEmpleado(docId) {
  try {
    await deleteDoc(doc(db, "empleados", docId));
    toast("🗑️ Empleado eliminado.");
    await cargarEmpleados();
  } catch (e) {
    toast("Error al eliminar.", "error");
    console.error(e);
  }
}

// ─── GUARDAR EXAMEN ──────────────────────────────────────────────
async function guardarExamen() {
  const cedula          = document.getElementById("exam-identification")?.value.trim();
  const nombre          = document.getElementById("exam-fullname")?.value.trim();
  const fechaRealizacion = document.getElementById("exam-realization-date")?.value;
  const tipo            = document.getElementById("exam-type")?.value;
  const empresa         = document.getElementById("exam-company")?.value.trim();
  const profesional     = document.getElementById("exam-professional")?.value.trim();
  const recomendaciones = document.getElementById("exam-recommendations")?.value.trim();
  const form            = document.getElementById("exam-form") || document.getElementById("exams-form-view");
  const editId          = form?.getAttribute("data-edit-id");

  if (!cedula || !nombre || !tipo) {
    toast("Completa los campos obligatorios: Identificación, Nombre y Tipo.", "error");
    return;
  }

  setBtnLoading("btn-save-exam-form", true);
  try {
    if (editId) {
      const docRef = doc(db, "examenes", editId);
      await updateDoc(docRef, {
        cedula, nombre, fechaRealizacion, tipo, empresa, profesional, recomendaciones,
        ultimaActualizacion: new Date().toISOString().split("T")[0]
      });
      toast("✅ Examen actualizado correctamente.");
    } else {
      await addDoc(collection(db, "examenes"), {
        cedula, nombre, fechaRealizacion, tipo, empresa, profesional, recomendaciones,
        estado: "pendiente",
        fechaRegistro: new Date().toISOString().split("T")[0]
      });
      toast("✅ Examen registrado correctamente.");
    }
    if (form) {
      form.reset?.();
      form.removeAttribute("data-edit-id");
    }
    await cargarExamenes();
    if (window.ui) window.ui.showExamsList();
  } catch (e) {
    toast("Error al guardar el examen.", "error");
    console.error(e);
  } finally {
    setBtnLoading("btn-save-exam-form", false);
  }
}

// ─── ELIMINAR EXAMEN ─────────────────────────────────────────────
async function eliminarExamen(docId) {
  try {
    await deleteDoc(doc(db, "examenes", docId));
    toast("🗑️ Examen eliminado.");
    await cargarExamenes();
  } catch (e) {
    toast("Error al eliminar.", "error");
    console.error(e);
  }
}

// ─── GUARDAR DOTACIÓN ────────────────────────────────────────────
async function guardarDotacion() {
  const cedula       = document.getElementById("dotacion-identification")?.value.trim();
  const nombre       = document.getElementById("dotacion-fullname")?.value.trim();
  const fechaEntrega = document.getElementById("dotacion-delivery-date")?.value;
  const prenda       = document.getElementById("dotacion-garment")?.value;
  const talla        = document.getElementById("dotacion-size")?.value;
  const observaciones = document.getElementById("dotacion-observations")?.value.trim();
  const form         = document.getElementById("dotacion-form") || document.getElementById("dotacion-form-view");
  const editId       = form?.getAttribute("data-edit-id");

  if (!cedula || !nombre || !prenda) {
    toast("Completa los campos obligatorios: Identificación, Nombre y Prenda.", "error");
    return;
  }

  setBtnLoading("btn-save-dotacion-form", true);
  try {
    if (editId) {
      const docRef = doc(db, "dotacion", editId);
      await updateDoc(docRef, {
        cedula, nombre, fechaEntrega, prenda, talla, observaciones,
        ultimaActualizacion: new Date().toISOString().split("T")[0]
      });
      toast("✅ Dotación actualizada correctamente.");
    } else {
      await addDoc(collection(db, "dotacion"), {
        cedula, nombre, fechaEntrega, prenda, talla, observaciones
      });
      toast("✅ Dotación registrada correctamente.");
    }
    if (form) {
      form.reset?.();
      form.removeAttribute("data-edit-id");
    }
    await cargarDotacion();
    if (window.ui) window.ui.showDotacionList();
  } catch (e) {
    toast("Error al guardar la dotación.", "error");
    console.error(e);
  } finally {
    setBtnLoading("btn-save-dotacion-form", false);
  }
}

// ─── ELIMINAR DOTACIÓN ───────────────────────────────────────────
async function eliminarDotacion(docId) {
  try {
    await deleteDoc(doc(db, "dotacion", docId));
    toast("🗑️ Dotación eliminada.");
    await cargarDotacion();
  } catch (e) {
    toast("Error al eliminar.", "error");
    console.error(e);
  }
}

// ─── GUARDAR TRABAJO EN CASA ─────────────────────────────────────
async function guardarWorkhome() {
  const cedula         = document.getElementById("workhome-identification")?.value.trim();
  const nombre         = document.getElementById("workhome-fullname")?.value.trim();
  const fechaSolicitud = document.getElementById("workhome-request-date")?.value;
  const motivo         = document.getElementById("workhome-motivo")?.value;
  const soporteFile    = document.getElementById("workhome-support-file")?.files[0];
  const form           = document.getElementById("workhome-form");
  const editId         = form?.getAttribute("data-edit-id");

  if (!cedula || !nombre || !motivo) {
    toast("Completa los campos obligatorios: Identificación, Nombre y Motivo.", "error");
    return;
  }

  setBtnLoading("btn-save-workhome-form", true);
  let soporteUrl = "";
  try {
    if (soporteFile) {
      toast("Subiendo archivo a Cloudinary...", "info");
      const formData = new FormData();
      formData.append("file", soporteFile);
      formData.append("upload_preset", "edo_Archivos");
      const res = await fetch("https://api.cloudinary.com/v1_1/diykxpt4o/auto/upload", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      if (res.ok && data.secure_url) {
        soporteUrl = data.secure_url;
        toast("Archivo subido correctamente a Cloudinary.", "success");
      } else {
        let msg = data.error && data.error.message ? data.error.message : "No se pudo subir el archivo de soporte.";
        toast("Error Cloudinary: " + msg, "error");
        setBtnLoading("btn-save-workhome-form", false);
        return;
      }
    }
    if (editId) {
      const docRef = doc(db, "trabajo_casa", editId);
      await updateDoc(docRef, {
        cedula, nombre, fechaSolicitud, motivo,
        soporteUrl: soporteUrl || undefined,
        ultimaActualizacion: new Date().toISOString().split("T")[0]
      });
      toast("✅ Solicitud actualizada correctamente.");
    } else {
      await addDoc(collection(db, "trabajo_casa"), {
        cedula,
        nombre,
        fechaSolicitud,
        motivo,
        estado: "pendiente",
        fechaRegistro: new Date().toISOString().split("T")[0],
        soporteUrl
      });
      toast("✅ Solicitud registrada correctamente.");
    }
    if (form) {
      form.reset();
      form.removeAttribute("data-edit-id");
    }
    await cargarWorkhome();
    if (window.ui) window.ui.showWorkhomeList();
  } catch (e) {
    toast("Error al guardar la solicitud.", "error");
    console.error(e);
  } finally {
    setBtnLoading("btn-save-workhome-form", false);
  }
}

// ─── ELIMINAR TRABAJO EN CASA ────────────────────────────────────
async function eliminarWorkhome(docId) {
  try {
    await deleteDoc(doc(db, "trabajo_casa", docId));
    toast("🗑️ Solicitud eliminada.");
    await cargarWorkhome();
  } catch (e) {
    toast("Error al eliminar.", "error");
    console.error(e);
  }
}

// ─── GUARDAR USUARIO ─────────────────────────────────────────────
async function guardarUsuario() {
  const email       = document.getElementById("user-email")?.value.trim();
  const nombre      = document.getElementById("user-fullname")?.value.trim();
  const estado      = document.getElementById("user-status")?.value;
  const fechaRegistro = document.getElementById("user-reg-date")?.value;
  const form        = document.getElementById("user-form");
  const editId      = form?.getAttribute("data-edit-id");

  if (!email || !nombre) {
    toast("Completa los campos obligatorios: Email y Nombre.", "error");
    return;
  }

  setBtnLoading("btn-save-user-form", true);
  try {
    if (editId) {
      const docRef = doc(db, "usuarios", editId);
      await updateDoc(docRef, {
        email,
        nombre,
        estado: estado || "activo",
        fechaRegistro: fechaRegistro || new Date().toISOString().split("T")[0]
      });
      toast("✅ Usuario actualizado correctamente.");
    } else {
      let passwordHash = await hashPassword('123456');
      await addDoc(collection(db, "usuarios"), {
        email,
        nombre,
        estado: estado || "activo",
        fechaRegistro: fechaRegistro || new Date().toISOString().split("T")[0],
        password: passwordHash
      });
      toast("✅ Usuario registrado correctamente. Contraseña inicial: 123456", "success");
    }
    if (form) {
      form.reset();
      form.removeAttribute("data-edit-id");
    }
    await cargarUsuarios();
    if (window.ui) window.ui.showUsersList();
  } catch (e) {
    toast("Error al guardar el usuario.", "error");
    console.error(e);
  } finally {
    setBtnLoading("btn-save-user-form", false);
  }
}

// ─── ELIMINAR USUARIO ────────────────────────────────────────────
async function eliminarUsuario(docId) {
  try {
    await deleteDoc(doc(db, "usuarios", docId));
    toast("🗑️ Usuario eliminado.");
    await cargarUsuarios();
  } catch (e) {
    toast("Error al eliminar.", "error");
    console.error(e);
  }
}

// ─── CARGAR TODO AL ENTRAR ───────────────────────────────────────
async function cargarTodo() {
  await Promise.all([
    cargarEmpleados(),
    cargarExamenes(),
    cargarDotacion(),
    cargarWorkhome(),
    cargarUsuarios()
  ]);
  actualizarDashboard();
}

// ─── AUTENTICACIÓN ───────────────────────────────────────────────
onAuthStateChanged(auth, (user) => {
  const viewLogin = document.getElementById("view-login");
  const viewApp   = document.getElementById("view-app");

  if (user) {
    // Usuario autenticado: mostrar la app
    viewLogin?.classList.add("hidden");
    viewApp?.classList.remove("hidden");
    // Mostrar email del usuario en el header
    const emailEl = document.querySelector("header .text-sm.font-semibold");
    if (emailEl) emailEl.textContent = user.email;
    // Cargar datos y mostrar dashboard
    if (window.ui) window.ui.showPage("dashboard");
    cargarTodo();
  } else {
    // Sin sesión: mostrar login
    viewLogin?.classList.remove("hidden");
    viewApp?.classList.add("hidden");
  }
});

// ─── LISTENER: formulario de login ──────────────────────────────

// Función para hashear la contraseña (SHA-256)
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

document.getElementById("login-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const btn      = e.target.querySelector("button[type=submit]");

  btn.disabled    = true;
  btn.textContent = "Ingresando...";

  // Primero intenta login como Administrador (Firebase Auth)
  try {
    await signInWithEmailAndPassword(auth, email, password);
    sessionStorage.setItem("userRole", "Administrador");
    localStorage.setItem("userRole", "Administrador");
    localStorage.setItem("userEmail", email);
    return;
  } catch (err) {
    // Si falla, intenta login como Operador (colección usuarios)
    try {
      const q = query(collection(db, "usuarios"));
      const snap = await getDocs(q);
      const passHash = await hashPassword(password);
      let found = false;
      let docId = null;
      snap.forEach(docu => {
        const data = docu.data();
        // Si el usuario no tiene campo password, permite setearlo la primera vez
        if (data.email === email) {
          if (!data.password) {
            found = data;
            docId = docu.id;
            found._setPassword = true;
          } else if (data.password === passHash) {
            found = data;
            docId = docu.id;
          }
        }
      });
      if (found) {
        // Si no tenía password, lo seteamos ahora
        if (found._setPassword && docId) {
          await updateDoc(doc(db, "usuarios", docId), { password: passHash });
        }
        document.getElementById("view-login")?.classList.add("hidden");
        document.getElementById("view-app")?.classList.remove("hidden");
        const emailEl = document.querySelector("header .text-sm.font-semibold");
        if (emailEl) emailEl.textContent = found.nombre || found.email;
        const rolEl = document.querySelector("header .text-xs.text-slate-500");
        if (rolEl) rolEl.textContent = "Operador";
        sessionStorage.setItem("userRole", "Operador");
        localStorage.setItem("userRole", "Operador");
        localStorage.setItem("userEmail", found.email);
        if (window.ui) window.ui.showPage("dashboard");
        cargarTodo();
        return;
      } else {
        toast("Usuario o contraseña incorrectos.", "error");
      }
    } catch (e2) {
      toast("Error al validar usuario.", "error");
      console.error(e2);
    }
  } finally {
    btn.disabled    = false;
    btn.textContent = "Ingresar";
  }
});

// ─── LISTENER: botón de cerrar sesión ───────────────────────────
document.getElementById("btn-logout")?.addEventListener("click", async () => {
  // Obtener el rol antes de limpiar sessionStorage
  const userRole = sessionStorage.getItem("userRole");
  // Limpiar toda la sessionStorage y localStorage
  sessionStorage.clear();
  localStorage.removeItem("userRole");
  localStorage.removeItem("userEmail");
  // Si es administrador, cerrar sesión de Firebase
  if (userRole === "Administrador") {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("Error al cerrar sesión de Firebase:", e);
    }
  }
  // Mostrar login y ocultar app sin recargar
  const viewLogin = document.getElementById("view-login");
  const viewApp = document.getElementById("view-app");
  viewLogin?.classList.remove("hidden");
  viewApp?.classList.add("hidden");
  const loginForm = document.getElementById("login-form");
  loginForm?.reset();
});

// ─── LISTENER: botones guardar de formularios ───────────────────
document.getElementById("btn-save-employee-form")?.addEventListener("click", async function(e) {
  const form = document.getElementById("employee-form");
  if (!form) return;
  let accion = form.hasAttribute("data-edit-id") ? "Editar" : "Registrar";
  await guardarEmpleado();
  toast(`Acción: ${accion}`, "info");
  resetFormFields(form);
  form.removeAttribute("data-edit-id");
});
document.getElementById("btn-save-exam-form")?.addEventListener("click", async function(e) {
  const form = document.getElementById("exam-form") || document.getElementById("exams-form-view");
  if (!form) return;
  let accion = form.hasAttribute("data-edit-id") ? "Editar" : "Registrar";
  await guardarExamen();
  toast(`Acción: ${accion}`, "info");
  resetFormFields(form);
  form.removeAttribute("data-edit-id");
});
document.getElementById("btn-save-dotacion-form")?.addEventListener("click", async function(e) {
  const form = document.getElementById("dotacion-form") || document.getElementById("dotacion-form-view");
  if (!form) return;
  let accion = form.hasAttribute("data-edit-id") ? "Editar" : "Registrar";
  await guardarDotacion();
  toast(`Acción: ${accion}`, "info");
  resetFormFields(form);
  form.removeAttribute("data-edit-id");
});
// Para trabajo en casa, el formulario de edición es 'workhome-edit-form'
document.getElementById("btn-save-workhome-form")?.addEventListener("click", async function(e) {
  const form = document.getElementById("workhome-edit-form") || document.getElementById("workhome-form");
  if (!form) return;
  let accion = form.hasAttribute("data-edit-id") ? "Editar" : "Registrar";
  await guardarWorkhome();
  toast(`Acción: ${accion}`, "info");
  resetFormFields(form);
  form.removeAttribute("data-edit-id");
});
document.getElementById("btn-save-user-form")?.addEventListener("click", async function(e) {
  const form = document.getElementById("user-form");
  if (!form) return;
  let accion = form.hasAttribute("data-edit-id") ? "Editar" : "Registrar";
  await guardarUsuario();
  toast(`Acción: ${accion}`, "info");
  resetFormFields(form);
  form.removeAttribute("data-edit-id");
});

// ─── LISTENER: clicks en botones de eliminar (delegación) ───────
document.addEventListener("click", async (event) => {
  // Abrir wizard de edición de trabajo en casa
  const btnEditWh = event.target.closest(".workhome-edit-btn");
  if (btnEditWh) {
    // Buscar el docId en la fila
    const row = btnEditWh.closest("tr");
    const docId = row?.dataset.id;
    if (user) {
      // Usuario autenticado: mostrar la app
      viewLogin?.classList.add("hidden");
      viewApp?.classList.remove("hidden");
      // Mostrar email del usuario en el header
      const emailEl = document.querySelector("header .text-sm.font-semibold");
      if (emailEl) emailEl.textContent = user.email;
      // Guardar en localStorage solo si no está ya como Operador
      if (localStorage.getItem("userRole") !== "Operador") {
        localStorage.setItem("userRole", "Administrador");
        localStorage.setItem("userEmail", user.email);
      }
      // Cargar datos y mostrar dashboard
      if (window.ui) window.ui.showPage("dashboard");
      cargarTodo();
    } else {
      // Sin sesión: mostrar login
      viewLogin?.classList.remove("hidden");
      viewApp?.classList.add("hidden");
      // Limpiar localStorage
      localStorage.removeItem("userRole");
      localStorage.removeItem("userEmail");
    }
    // ─── AL INICIAR: restaurar sesión desde localStorage si existe ─────────────
    window.addEventListener("DOMContentLoaded", () => {
      // Solo restaurar si NO hay usuario autenticado en Firebase
      const savedRole = localStorage.getItem("userRole");
      const savedEmail = localStorage.getItem("userEmail");
      // Si ya hay usuario autenticado, no hacer nada (onAuthStateChanged lo maneja)
      if (!auth.currentUser && savedRole && savedEmail) {
        sessionStorage.setItem("userRole", savedRole);
        // Simular login visual
        document.getElementById("view-login")?.classList.add("hidden");
        document.getElementById("view-app")?.classList.remove("hidden");
        const emailEl = document.querySelector("header .text-sm.font-semibold");
        if (emailEl) emailEl.textContent = savedEmail;
        const rolEl = document.querySelector("header .text-xs.text-slate-500");
        if (rolEl) rolEl.textContent = savedRole;
        if (window.ui) window.ui.showPage("dashboard");
        cargarTodo();
      }
    });
    return;
  }

  // Marcar fila de empleado para eliminar
  const btnDelEmp = event.target.closest(".employee-delete-btn");
  if (btnDelEmp) {
    document.querySelectorAll("#employees-table-body tr").forEach(r => r.classList.remove("selected-to-delete"));
    btnDelEmp.closest("tr")?.classList.add("selected-to-delete");
  }

  // Eliminar empleado (confirmado)
  const btnConfirmEmp = event.target.closest("#btn-confirm-delete-employee");
  if (btnConfirmEmp) {
    const row = document.querySelector("#employees-table-body tr.selected-to-delete");
    const id  = row?.dataset.id;
    if (id) {
      await eliminarEmpleado(id);
      if (window.ui) window.ui.closeEmployeeDeleteModal();
    }
    return;
  }

  // Eliminar examen (confirmado)
  const btnConfirmEx = event.target.closest("#btn-confirm-delete-exam");
  if (btnConfirmEx) {
    const row = document.querySelector("#exams-table-body tr.selected-to-delete");
    const id  = row?.dataset.id;
    if (id) {
      await eliminarExamen(id);
      if (window.ui) window.ui.closeExamDeleteModal();
    }
    return;
  }
  const btnDelEx = event.target.closest(".exam-delete-btn");
  if (btnDelEx) {
    document.querySelectorAll("#exams-table-body tr").forEach(r => r.classList.remove("selected-to-delete"));
    btnDelEx.closest("tr")?.classList.add("selected-to-delete");
  }

  // Eliminar dotación (confirmado)
  const btnConfirmDot = event.target.closest("#btn-confirm-delete-dotacion");
  if (btnConfirmDot) {
    const row = document.querySelector("#dotacion-table-body tr.selected-to-delete");
    const id  = row?.dataset.id;
    if (id) {
      await eliminarDotacion(id);
      if (window.ui) window.ui.closeDotacionDeleteModal();
    }
    return;
  }
  const btnDelDot = event.target.closest(".dotacion-delete-btn");
  if (btnDelDot) {
    document.querySelectorAll("#dotacion-table-body tr").forEach(r => r.classList.remove("selected-to-delete"));
    btnDelDot.closest("tr")?.classList.add("selected-to-delete");
  }

  // Eliminar workhome (confirmado)
  const btnConfirmWh = event.target.closest("#btn-confirm-delete-workhome");
  if (btnConfirmWh) {
    const row = document.querySelector("#workhome-table-body tr.selected-to-delete");
    const id  = row?.dataset.id;
    if (id) {
      await eliminarWorkhome(id);
      if (window.ui) window.ui.closeWorkhomeDeleteModal();
    }
    return;
  }
  const btnDelWh = event.target.closest(".workhome-delete-btn");
  if (btnDelWh) {
    document.querySelectorAll("#workhome-table-body tr").forEach(r => r.classList.remove("selected-to-delete"));
    btnDelWh.closest("tr")?.classList.add("selected-to-delete");
  }

  // Eliminar usuario (confirmado)
  const btnConfirmUsr = event.target.closest("#btn-confirm-delete-user");
  if (btnConfirmUsr) {
    const row = document.querySelector("#users-table-body tr.selected-to-delete");
    const id  = row?.dataset.id;
    if (id) {
      await eliminarUsuario(id);
      if (window.ui) window.ui.closeUserDeleteModal();
    }
    return;
  }
  const btnDelUsr = event.target.closest(".user-delete-btn");
  if (btnDelUsr) {
    document.querySelectorAll("#users-table-body tr").forEach(r => r.classList.remove("selected-to-delete"));
    btnDelUsr.closest("tr")?.classList.add("selected-to-delete");
  }
});
