/* ==========================================================================
   1. NAVEGACIÓN ENTRE PESTAÑAS
   ========================================================================== */
function showTab(sectionId, btnElement) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(sectionId).classList.add('active');
  if (btnElement) btnElement.classList.add('active');

  if (sectionId === 'progreso') {
    renderBarChart('progresoChartMirror');
  }
}

/* ==========================================================================
   2. INICIO: GUÍA RÁPIDA Y SELECTOR DE PLANTAS
   ========================================================================== */
function toggleQuickGuide(show) {
  const guide = document.getElementById('quickGuide');
  if (show) {
    guide.classList.add('open');
  } else {
    guide.classList.remove('open');
  }
}

const plantasDB = {
  tomate: {
    titulo: 'Tomate Cherry',
    desc: 'Planta trepadora de fruto dulce y alta producción en climas templados. Requiere tutorado para mantener los frutos limpios y aireados.',
    img: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=700&q=80',
    caption: 'Vista del cultivo: Tomate Cherry saludable',
    riego: 'Cada 2 días en la base, evitando mojar las hojas.',
    sol: 'Sol directo mínimo de 6 a 8 horas diarias.',
    suelo: 'Tierra suelta rica en humus de lombriz cada 15 días.',
    mantenimiento: 'Poda de chupones axilares y revisión preventiva de pulgón.'
  },
  lechuga: {
    titulo: 'Lechuga Romana',
    desc: 'Hortaliza de hoja crujiente y crecimiento rápido ideal para bancales compartidos y cosecha escalonada.',
    img: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=700&q=80',
    caption: 'Vista del cultivo: Lechuga Romana fresca',
    riego: 'Riego frecuente y ligero manteniendo humedad constante sin encharcar.',
    sol: 'Semisombra o sol suave de mañana (4 a 5 horas).',
    suelo: 'Sustrato fresco bien drenado con compost maduro.',
    mantenimiento: 'Cosechar hojas externas primero y vigilar caracoles.'
  },
  albahaca: {
    titulo: 'Albahaca Dulce',
    desc: 'Planta aromática compañera perfecta del tomate; repele insectos de forma natural y mejora el sabor del huerto.',
    img: 'https://images.unsplash.com/photo-1618164435735-413d3b066c9a?auto=format&fit=crop&w=700&q=80',
    caption: 'Vista del cultivo: Albahaca aromática',
    riego: 'Moderado cada 2 días, dejando secar ligeramente la capa superior.',
    sol: 'Luz abundante, protegida de heladas o vientos fríos.',
    suelo: 'Tierra fértil, ligera y con buen drenaje.',
    mantenimiento: 'Pellizcar las puntas florales para estimular hojas nuevas.'
  },
  zanahoria: {
    titulo: 'Zanahoria Criolla',
    desc: 'Raíz comestible rica en betacarotenos que ayuda a airear el suelo profundo del bancal.',
    img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=700&q=80',
    caption: 'Vista del cultivo: Zanahorias recién cosechadas',
    riego: 'Riego fino en lluvia durante la germinación; luego espaciado.',
    sol: 'Pleno sol durante al menos 6 horas al día.',
    suelo: 'Suelo profundo, sin piedras ni terrones para que la raíz crezca recta.',
    mantenimiento: 'Aclareo de plántulas dejando 5 cm entre cada zanahoria.'
  }
};

function updatePlantInfo() {
  const key = document.getElementById('plantSelector').value;
  const p = plantasDB[key];
  document.getElementById('plantTitle').textContent = p.titulo;
  document.getElementById('plantDesc').textContent = p.desc;
  document.getElementById('plantImg').src = p.img;
  document.getElementById('plantCaption').textContent = p.caption;
  document.getElementById('careWater').textContent = p.riego;
  document.getElementById('careSun').textContent = p.sol;
  document.getElementById('careSoil').textContent = p.suelo;
  document.getElementById('carePrune').textContent = p.mantenimiento;
}

/* ==========================================================================
   3. CONSULTAS Y JUNTA DE VECINOS
   ========================================================================== */
const diagnosticosDB = {
  hojas_amarillas: {
    resultado: 'Posible exceso de riego o carencia de nitrógeno disponible en el sustrato.',
    sugerencia: 'Espaciar los riegos comprobando la humedad a 3 cm de profundidad y aplicar té de compost o humus líquido.'
  },
  plagas: {
    resultado: 'Infestación temprana de insectos chupadores (pulgón verde o mosca blanca) en brotes tiernos.',
    sugerencia: 'Pulverizar jabón potásico diluido al 2% al atardecer durante 3 días y plantar caléndula o albahaca cerca.'
  },
  crecimiento_lento: {
    resultado: 'Compactación del suelo o baja exposición lumínica para el ciclo de la planta.',
    sugerencia: 'Airear suavemente la superficie con escardillo sin dañar raíces y añadir una capa de compost maduro.'
  },
  manchas_blancas: {
    resultado: 'Presencia de hongo Oídio favorecido por alta humedad ambiental y poca ventilación.',
    sugerencia: 'Retirar hojas muy afectadas, evitar mojar el follaje y aplicar infusión de cola de caballo o bicarbonato diluido.'
  }
};

function procesarConsulta() {
  const planta = document.getElementById('consultaPlanta').value;
  const problema = document.getElementById('consultaProblema').value;
  const errorBox = document.getElementById('consultaError');
  const resBox = document.getElementById('resultadoConsultaBox');

  if (!planta || !problema) {
    errorBox.classList.add('visible');
    resBox.innerHTML = `<p class="missing-text">⚠️ Faltan datos para generar el diagnóstico.</p>`;
    return;
  }

  errorBox.classList.remove('visible');
  const diag = diagnosticosDB[problema];

  resBox.innerHTML = `
    <p><strong>Cultivo evaluado:</strong> ${planta}</p>
    <p style="margin-top:0.6rem;"><strong>Resultado del análisis:</strong> ${diag.resultado}</p>
    <p style="margin-top:0.6rem;"><strong>Sugerencia ecológica:</strong> ${diag.sugerencia}</p>
  `;
}

// Reloj en tiempo real para la Junta de Vecinos
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const clockEl = document.getElementById('liveClock');
  if (clockEl) {
    clockEl.textContent = `🕒 Hora actual: ${timeStr}`;
  }
}
setInterval(updateClock, 1000);
updateClock();

// Horarios disponibles de Junta de Vecinos
const horariosJunta = [
  { id: 1, dia: 'Sábado · 10:00 AM', tema: 'Planificación de siembra y reparto de semillas', cupos: 6, unido: false },
  { id: 2, dia: 'Miércoles · 06:00 PM', tema: 'Mantenimiento de compostera y riego', cupos: 4, unido: false },
  { id: 3, dia: 'Domingo · 09:30 AM', tema: 'Cosecha comunitaria y balance mensual', cupos: 8, unido: false }
];

function renderHorariosJunta() {
  const grid = document.getElementById('slotsGrid');
  grid.innerHTML = horariosJunta.map(slot => `
    <div class="slot-card">
      <div>
        <strong style="color: var(--green-dark-text);">${slot.dia}</strong>
        <p style="font-size: 0.9rem; margin-top: 0.25rem;">${slot.tema}</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem;">
        <span style="font-size:0.82rem; font-weight:700; color:var(--brown-text);">Cupos: ${slot.cupos}</span>
        <button class="btn ${slot.unido ? 'btn-outline' : 'btn-green'}" style="padding:0.35rem 0.75rem; font-size:0.85rem;" onclick="toggleReservaHorario(${slot.id})">
          ${slot.unido ? '✓ Confirmado' : 'Reservar horario'}
        </button>
      </div>
    </div>
  `).join('');
}

function toggleReservaHorario(id) {
  const slot = horariosJunta.find(h => h.id === id);
  if (!slot) return;

  if (!slot.unido && slot.cupos > 0) {
    slot.unido = true;
    slot.cupos--;
    const pList = document.getElementById('participantsList');
    if (!document.getElementById('chip-tu')) {
      pList.insertAdjacentHTML('beforeend', `<span id="chip-tu" class="participant-chip">🌟 Tú (Vecino activo)</span>`);
    }
  } else if (slot.unido) {
    slot.unido = false;
    slot.cupos++;
  }
  renderHorariosJunta();
}

/* ==========================================================================
   4. DATOS Y GRÁFICA DE BARRAS VERTICALES APUNTANDO HACIA ARRIBA
   ========================================================================== */
const registrosHuerto = [
  { fecha: '2026-11-05', planta: 'Bancal 1 - Tomates', cuidado: 'Siembra inicial', responsable: 'Elena Ríos', progreso: 25 },
  { fecha: '2026-11-12', planta: 'Bancal 2 - Lechugas', cuidado: 'Riego profundo', responsable: 'Carlos Mendoza', progreso: 40 },
  { fecha: '2026-11-20', planta: 'Bancal 1 - Tomates', cuidado: 'Abono orgánico', responsable: 'Marta Gómez', progreso: 55 },
  { fecha: '2026-12-01', planta: 'Bancal 3 - Albahaca', cuidado: 'Poda y tutorado', responsable: 'Diego Paredes', progreso: 70 },
  { fecha: '2026-12-10', planta: 'Bancal 4 - Zanahoria', cuidado: 'Control biológico', responsable: 'Elena Ríos', progreso: 82 }
];

function renderTablaDatos() {
  const tbody = document.getElementById('tablaDatosBody');
  tbody.innerHTML = registrosHuerto.map(reg => `
    <tr>
      <td>${reg.fecha ? reg.fecha : '<span class="missing-text">Faltan datos</span>'}</td>
      <td>${reg.planta ? reg.planta : '<span class="missing-text">Faltan datos</span>'}</td>
      <td>${reg.cuidado ? reg.cuidado : '<span class="missing-text">Faltan datos</span>'}</td>
      <td>${reg.responsable ? reg.responsable : '<span class="missing-text">Faltan datos</span>'}</td>
    </tr>
  `).join('');
}

function agregarRegistroDato() {
  const fecha = document.getElementById('datoFecha').value.trim();
  const planta = document.getElementById('datoPlanta').value.trim();
  const cuidadoSelect = document.getElementById('datoCuidado');
  const cuidado = cuidadoSelect.value;
  const responsable = document.getElementById('datoResponsable').value.trim();
  const errorBox = document.getElementById('datosError');

  // Si falta algún dato, mostrar "Faltan datos" en rojo
  if (!fecha || !planta || !cuidado || !responsable) {
    errorBox.classList.add('visible');
    return;
  }

  errorBox.classList.remove('visible');

  const selectedOption = cuidadoSelect.options[cuidadoSelect.selectedIndex];
  const incremento = parseInt(selectedOption.getAttribute('data-pts') || '8', 10);
  const ultimoProgreso = registrosHuerto[registrosHuerto.length - 1].progreso;
  const nuevoProgreso = Math.min(100, ultimoProgreso + incremento);

  registrosHuerto.push({
    fecha,
    planta,
    cuidado,
    responsable,
    progreso: nuevoProgreso
  });

  // Limpiar campos
  document.getElementById('datoPlanta').value = '';
  document.getElementById('datoCuidado').value = '';
  document.getElementById('datoResponsable').value = '';

  renderTablaDatos();
  renderBarChart('barChartDatos');
}

function renderBarChart(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Asegurar que tenga la clase de contenedor de barras
  container.className = 'bar-chart-area';

  container.innerHTML = registrosHuerto.map((reg, idx) => {
    const isLast = idx === registrosHuerto.length - 1;
    const shortDate = reg.fecha.slice(5); // MM-DD
    return `
      <div class="bar-column" title="${reg.fecha} - ${reg.cuidado} (${reg.progreso}%)">
        <span class="bar-value">${reg.progreso}%</span>
        <div class="bar-fill ${isLast ? 'latest' : ''}" style="height: ${reg.progreso}%;"></div>
        <span class="bar-label">${shortDate}</span>
        <span class="bar-sublabel">${reg.cuidado}</span>
      </div>
    `;
  }).join('');

  // Actualizar KPI y Resumen
  const inicial = registrosHuerto[0].progreso;
  const actual = registrosHuerto[registrosHuerto.length - 1].progreso;
  const ganancia = actual - inicial;

  const kpiEl = document.getElementById('kpiGrowth');
  if (kpiEl) {
    kpiEl.textContent = `📊 Progreso Actual: ${actual}% (+${ganancia}% acumulado)`;
  }

  const summaryEl = document.getElementById('chartSummary');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <strong>Resumen del Progreso:</strong> El huerto comenzó con un <strong>${inicial}%</strong> de avance y ha subido de forma escalonada hasta alcanzar el <strong>${actual}%</strong> tras <strong>${registrosHuerto.length}</strong> cuidados registrados (+${ganancia}% de mejora total). Cada barra vertical representa el nivel acumulado tras la intervención de cada fecha.
    `;
  }
}

/* ==========================================================================
   5. CONFIGURACIÓN
   ========================================================================== */
function guardarConfiguracion() {
  const nuevoNombre = document.getElementById('cfgNombre').value.trim();
  const errorBox = document.getElementById('configError');
  const savedMsg = document.getElementById('cfgSavedMsg');

  if (!nuevoNombre) {
    errorBox.classList.add('visible');
    savedMsg.style.display = 'none';
    return;
  }

  errorBox.classList.remove('visible');
  document.getElementById('headerBrandTitle').textContent = `🌱 ${nuevoNombre}`;
  document.getElementById('infoHuertoNombre').textContent = nuevoNombre;
  savedMsg.style.display = 'block';
}

/* ==========================================================================
   INICIALIZACIÓN AL CARGAR LA PÁGINA
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('datoFecha').value = new Date().toISOString().split('T')[0];
  renderHorariosJunta();
  renderTablaDatos();
  renderBarChart('barChartDatos');
});