// Comportamiento del menú en teléfonos y resaltado de la sección actual.
const botonMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav');
const enlaces = document.querySelectorAll('.nav a');

botonMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('open');
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  botonMenu.textContent = abierto ? '✕' : '☰';
});

enlaces.forEach(enlace => {
  enlace.addEventListener('click', () => {
    menu.classList.remove('open');
    botonMenu.setAttribute('aria-expanded', 'false');
    botonMenu.setAttribute('aria-label', 'Abrir menú');
    botonMenu.textContent = '☰';
  });
});

const observer = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (!entrada.isIntersecting) return;
    enlaces.forEach(enlace => enlace.classList.toggle('active', enlace.getAttribute('href') === '#' + entrada.target.id));
  });
}, { rootMargin: '-25% 0px -60% 0px' });
document.querySelectorAll('main section[id]').forEach(seccion => observer.observe(seccion));

document.getElementById('year').textContent = new Date().getFullYear();

// Detalle ampliado de cada exposición al presionar "Entrar · Info larga"
const contenidosModales = {
  exp1: {
    kicker: 'UNIDAD I • EXPOSICIÓN 1 (1.1 – 1.1.3)',
    titulo: 'Modelos de Arquitecturas de Cómputo',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/Unidad1.pdf',
    html: `<p>Analiza la evolución histórica de las computadoras y los paradigmas fundamentales que definen cómo se organizan la memoria y el procesamiento:</p>
      <ul>
        <li><strong>Arquitectura Von Neumann:</strong> Utiliza una única memoria principal compartida para almacenar tanto instrucciones como datos, comunicándose con la CPU mediante un mismo bus (cuello de botella de Von Neumann).</li>
        <li><strong>Arquitectura Harvard:</strong> Separa físicamente la memoria de instrucciones y la memoria de datos con buses independientes, permitiendo accesos simultáneos.</li>
        <li><strong>Arquitecturas Segmentadas (Pipelining):</strong> Divide la ejecución de instrucciones en etapas concurrentes (búsqueda, decodificación, ejecución y escritura) para aumentar el rendimiento.</li>
        <li><strong>Multiprocesamiento (Taxonomía de Flynn):</strong> Clasifica sistemas paralelos destacando <strong>SIMD</strong> (una instrucción sobre múltiples datos) y <strong>MIMD</strong> (múltiples instrucciones sobre múltiples datos).</li>
      </ul>`
  },
  exp2: {
    kicker: 'UNIDAD I • EXPOSICIÓN 2 (1.2 – 1.2.1)',
    titulo: 'Análisis de los Componentes de la CPU y Buses',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad1%202.pdf',
    html: `<p>Estudia los bloques internos que integran la Unidad Central de Procesamiento y las líneas de comunicación internas:</p>
      <ul>
        <li><strong>Unidad de Control (UC):</strong> Coordina y sincroniza el flujo de datos e instrucciones mediante señales de control.</li>
        <li><strong>Unidad Aritmético Lógica (ALU):</strong> Ejecuta operaciones aritméticas (por ejemplo, <code>5 + 3 = 8</code>) y operaciones lógicas (AND, OR, NOT, XOR).</li>
        <li><strong>Registros internos:</strong> Almacenamiento de altísima velocidad dentro del procesador.</li>
        <li><strong>Ciclo de instrucción:</strong> Secuencia continua de <em>Buscar (Fetch) → Decodificar (Decode) → Ejecutar (Execute)</em>.</li>
        <li><strong>Buses del sistema:</strong> Bus de Datos (bidireccional), Bus de Direcciones (unidireccional) y Bus de Control.</li>
      </ul>`
  },
  exp3: {
    kicker: 'UNIDAD I • EXPOSICIÓN 3 (1.2.2 – 1.2.3) • EQUIPO 1 - ZAYDA',
    titulo: 'Jerarquía de Memoria y Entrada / Salida',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad1..pdf',
    html: `<p>Explica el equilibrio entre velocidad, costo y capacidad en el almacenamiento, así como los mecanismos de comunicación con periféricos:</p>
      <ul>
        <li><strong>1.2.2 Memoria RAM vs Caché (L1, L2, L3):</strong> La caché L1 es la más rápida y cercana al núcleo; L2 y L3 amplían capacidad con menor velocidad que L1 pero mucho mayor que la memoria principal RAM.</li>
        <li><strong>1.2.3 E/S Programada:</strong> La CPU consulta constantemente el estado del dispositivo (polling), consumiendo ciclos de reloj.</li>
        <li><strong>E/S por Interrupciones:</strong> El periférico avisa a la CPU cuando está listo, evitando esperas activas.</li>
        <li><strong>Acceso Directo a Memoria (DMA):</strong> Un controlador dedicado transfiere bloques entre memoria y periféricos liberando a la CPU.</li>
      </ul>`
  },
  exp4: {
    kicker: 'UNIDAD I • EXPOSICIÓN 4 (1.2.4 – 1.2.5)',
    titulo: 'Buses del Sistema e Interrupciones',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad1.1.pdf',
    html: `<p>Detalla los parámetros físicos y lógicos que determinan el desempeño de los buses y la atención de eventos externos:</p>
      <ul>
        <li><strong>1.2.4 Parámetros de Buses:</strong> Ancho del bus (bits transmitidos en paralelo), frecuencia de operación (MHz/GHz) y latencia de transferencia.</li>
        <li><strong>Estándares principales:</strong> <strong>PCIe</strong> (expansión de alta velocidad), <strong>USB</strong> (periféricos externos) y <strong>SATA</strong> (almacenamiento).</li>
        <li><strong>1.2.5 Interrupciones:</strong> Señales <strong>IRQ</strong> (Interrupt Request) emitidas por hardware o software que suspenden temporalmente el flujo normal para ejecutar una <strong>ISR</strong> (Interrupt Service Routine).</li>
      </ul>`
  },
  exp5: {
    kicker: 'UNIDAD II • EXPOSICIÓN 5 (2.1 – 2.4)',
    titulo: 'Estructura y Funcionamiento del Procesador',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad2.pdf',
    html: `<p><strong>Integrantes:</strong> Braulio Acosta • Cristian Flores • Samuel Hernández.</p>
      <ul>
        <li><strong>2.1 Organización del procesador:</strong> Interconexión entre Unidad de Control, ALU y Banco de Registros mediante buses internos.</li>
        <li><strong>2.2 Registros visibles y de control:</strong> <strong>PC</strong> (apunta a la siguiente instrucción), <strong>IR</strong> (contiene la instrucción actual), <strong>MAR</strong> (dirección de memoria) y <strong>MBR</strong> (dato leído o por escribir).</li>
        <li><strong>2.3 Ciclo de instrucción:</strong> Etapas detalladas de Fetch, Decode y Execute.</li>
        <li><strong>2.4 Modos de direccionamiento:</strong> Inmediato, Directo, Por Registro, Indirecto e Indexado.</li>
      </ul>`
  },
  u2ejemplos: {
    kicker: 'UNIDAD II • GUÍA DE ESTUDIO',
    titulo: 'Ejemplos Clave de Direccionamiento en Ensamblador',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad2.pdf',
    html: `<p>Desglose de las instrucciones de referencia para estudiar los modos de direccionamiento de la Unidad II:</p>
      <ul>
        <li><code>MOV AX, 0ABCDh</code> — <strong>Inmediato:</strong> El operando <code>0ABCDh</code> está incluido directamente dentro de la propia instrucción.</li>
        <li><code>MOV BX, [1234H]</code> — <strong>Directo:</strong> Los corchetes indican la dirección efectiva exacta de memoria (<code>1234H</code>) donde reside el dato.</li>
        <li><code>MOV AX, CX</code> — <strong>Por Registro:</strong> Tanto el origen como el destino son registros internos de la CPU.</li>
        <li><code>MOV AX, [BX]</code> — <strong>Indirecto:</strong> El registro <code>BX</code> contiene la dirección de memoria en la que se encuentra el operando.</li>
        <li><code>MOV AX, [BX+SI+8]</code> — <strong>Indexado:</strong> La dirección efectiva se calcula sumando un registro base (<code>BX</code>), un índice (<code>SI</code>) y un desplazamiento constante (<code>8</code>).</li>
      </ul>`
  },
  exp6p1: {
    kicker: 'UNIDAD III • EXPOSICIÓN 6 • PARTE 1 (3.1)',
    titulo: 'Chipset: Arquitectura, CPU, Buses, E/S e Interrupciones',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad3-chipset.pdf',
    html: `<p><strong>Equipo:</strong> Alondra Nolasco Moreno • Mytzi Joselin Arredondo Arzola • Ricardo Jahziel Velasco Castro.</p>
      <ul>
        <li><strong>3.1 Chipset:</strong> Conjunto de circuitos integrados que coordinan el tráfico de datos entre el procesador, la memoria y los periféricos en la tarjeta madre.</li>
        <li><strong>3.1.1 CPU:</strong> Operaciones en ALU (<code>5 + 3 = 8</code>), registros y control.</li>
        <li><strong>3.1.2 Buses y Puentes:</strong> Comunicación a través del <strong>FSB</strong> hacia el <strong>Northbridge</strong> (memoria y gráficos de alta velocidad) y <strong>Southbridge</strong> (periféricos y E/S).</li>
        <li><strong>3.1.5 DMA y 3.1.8 Video:</strong> Transferencias directas a RAM sin saturar la CPU y manejo de salida de video estándar <strong>VGA</strong>.</li>
      </ul>`
  },
  exp6p2: {
    kicker: 'UNIDAD III • EXPOSICIÓN 6 • PARTE 2 (3.2 – 3.3)',
    titulo: 'Chipset: Aplicaciones, Almacenamiento y Ambientes de Servicio',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad3-chipset.pdf',
    html: `<p><strong>Equipo:</strong> Alondra Nolasco Moreno • Mytzi Joselin Arredondo Arzola • Ricardo Jahziel Velasco Castro.</p>
      <ul>
        <li><strong>3.2.1 E/S:</strong> Interfaces de comunicación entre la CPU y los dispositivos externos.</li>
        <li><strong>3.2.2 / 3.2.3 Almacenamiento:</strong> Comparativa de tecnologías: tarjetas <strong>SD</strong>, unidades de estado sólido <strong>SSD</strong>, discos duros <strong>HDD</strong>, puertos <strong>USB 3.2</strong> (hasta 20 Gbps) y almacenamiento en la <strong>Nube</strong>.</li>
        <li><strong>3.3.1 Negocios:</strong> Aplicación de la infraestructura de cómputo en la estrategia competitiva (modelo de Porter).</li>
        <li><strong>3.3.2 Industria:</strong> Integración en entornos productivos mediante controladores <strong>PLC</strong>, supervisión <strong>SCADA</strong> y sistemas de gestión <strong>ERP</strong>.</li>
      </ul>`
  },
  exp7: {
    kicker: 'UNIDAD IV • EXPOSICIÓN 7 (4.1 – 4.3)',
    titulo: 'Computación Paralela: Aspectos Básicos y Memoria Compartida',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad4-parte%201.pdf',
    html: `<p><strong>Integrantes:</strong> Héctor Emiliano Morán Briceño • Vanesa Yamileth Estrada Lumbreras • Luis Eduardo Santana Castillo.</p>
      <ul>
        <li><strong>4.1 Aspectos Básicos:</strong> Descomposición de un problema grande en subproblemas simultáneos mediante múltiples núcleos (<em>Cores</em>) e hilos (<em>Threads</em>). Incluye el análisis de aceleración máxima teórica con la <strong>Ley de Amdahl</strong>.</li>
        <li><strong>4.2 Tipos de paralelismo:</strong> Paralelismo a nivel de Bit, a nivel de Instrucción (<strong>ILP</strong>), a nivel de Hilos (<strong>TLP</strong>) y a nivel de Tarea.</li>
        <li><strong>4.3 Memoria Compartida:</strong> Arquitecturas SMP / NUMA donde todos los procesadores comparten un único espacio de direcciones global.</li>
      </ul>`
  },
  exp8: {
    kicker: 'UNIDAD IV • EXPOSICIÓN 8 (4.3.1 – 4.5)',
    titulo: 'Memoria Distribuida, Redes de Interconexión y Casos de Estudio',
    pdf: 'https://stunning-brioche-1a3b29.netlify.app/unidad4-parte2.pdf',
    html: `<p><strong>Integrantes:</strong> Héctor Emiliano Morán Briceño • Vanesa Yamileth Estrada Lumbreras • Luis Eduardo Santana Castillo.</p>
      <ul>
        <li><strong>4.3.1 Redes Dinámicas:</strong> Conexiones conmutables en tiempo de ejecución: Bus, Matriz Crossbar y Redes Multietapa.</li>
        <li><strong>4.4 Memoria Distribuida:</strong> Cada nodo posee su propia memoria local privada y se comunica con otros mediante paso de mensajes (clústeres).</li>
        <li><strong>4.4.1 Redes Estáticas:</strong> Topologías fijas punto a punto: Anillo, Malla, Árbol e Hipercubo.</li>
        <li><strong>4.5 Casos de Estudio:</strong> Aplicaciones reales en Supercomputadoras, Centros de datos (Data Centers) y sistemas financieros/bancarios.</li>
      </ul>`
  }
};

const modal = document.getElementById('info-modal');
const modalKicker = document.getElementById('modal-kicker');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalPdf = document.getElementById('modal-pdf');
const cerrarBtn1 = document.getElementById('modal-close');
const cerrarBtn2 = document.getElementById('modal-close-btn');

document.querySelectorAll('.modal-trigger').forEach(btn => {
  btn.addEventListener('click', () => {
    const data = contenidosModales[btn.dataset.modal];
    if (!data) return;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.titulo;
    modalBody.innerHTML = data.html;
    modalPdf.href = data.pdf;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function cerrarModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

cerrarBtn1.addEventListener('click', cerrarModal);
cerrarBtn2.addEventListener('click', cerrarModal);
modal.addEventListener('click', e => {
  if (e.target === modal) cerrarModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('open')) cerrarModal();
});
