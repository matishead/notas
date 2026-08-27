// ============================================================
// GESTOR DE NOTAS — Proyecto Semana 3
// Aplica: fundamentos (variables, tipos, arrays, objetos),
// estructuras de control (if/else, for...of, while) y
// funciones (declaración, parámetros, retorno, arrow functions).
//
// A propósito NO usa addEventListener ni document.querySelector
// con interacción de clics: eso es contenido de las Semanas 4 y 5.
// ============================================================

// --- FUNDAMENTOS: datos iniciales como const + arrays de objetos ---
const estudiantes = [
  { nombre: "Ana Gómez", notas: [4.5, 4.0, 4.8] },
  { nombre: "Luis Pérez", notas: [3.0, 2.5, 3.2] },
  { nombre: "Marta Ruiz", notas: [2.0, 1.8, 2.5] },
];

// --- FUNCIONES: cálculo del promedio (usa un bucle for...of) ---
function calcularPromedio(notas) {
  let suma = 0;
  for (const n of notas) {
    suma += n;
  }
  return suma / notas.length;
}

// --- FUNCIONES: clasificación con estructura de control if/else ---
function clasificar(promedio) {
  if (promedio >= 4.5) return "Aprobado";
  if (promedio >= 3.0) return "Aprobado";
  if (promedio >= 2.5) return "En recuperación";
  return "Reprobado";
}

// Función flecha: convierte la clasificación en el nombre de clase CSS
const claseCss = (clasificacion) => {
  if (clasificacion === "Aprobado") return "aprobado";
  if (clasificacion === "En recuperación") return "recuperacion";
  return "reprobado";
};

// --- FUNCIONES: arma el HTML de una fila de la tabla ---
function generarFilaReporte(estudiante) {
  const promedio = calcularPromedio(estudiante.notas);
  const clasificacion = clasificar(promedio);
  return `
    <tr>
      <td>${estudiante.nombre}</td>
      <td>${estudiante.notas.join(", ")}</td>
      <td>${promedio.toFixed(2)}</td>
      <td class="${claseCss(clasificacion)}">${clasificacion}</td>
    </tr>
  `;
}

// --- ESTRUCTURAS DE CONTROL: pedir un estudiante extra con prompt() ---
// while: se repite hasta que la nota ingresada sea un número válido.
function pedirNotaValida(mensaje) {
  let valor = null;
  let esValida = false;
  while (!esValida) {
    const entrada = prompt(mensaje);
    if (entrada === null) {
      // El usuario canceló el prompt: se detiene el intento.
      return null;
    }
    valor = parseFloat(entrada);
    esValida = !isNaN(valor) && valor >= 0 && valor <= 5;
    if (!esValida) {
      alert("Por favor ingresa un número entre 0 y 5.");
    }
  }
  return valor;
}

function pedirEstudianteAdicional() {
  const nombre = prompt("Nombre del estudiante adicional (deja vacío para omitir):");
  if (!nombre) {
    return null; // el usuario no quiso agregar a nadie
  }

  const notasNuevas = [];
  for (let i = 1; i <= 3; i++) {
    const nota = pedirNotaValida(`Nota ${i} de ${nombre} (0 a 5):`);
    if (nota === null) {
      return null; // se canceló a mitad de camino
    }
    notasNuevas.push(nota);
  }

  return { nombre, notas: notasNuevas };
}

const estudianteExtra = pedirEstudianteAdicional();
if (estudianteExtra !== null) {
  estudiantes.push(estudianteExtra);
}

// --- Pintar el resultado (una sola vez, sin eventos) ---
const cuerpoTabla = document.querySelector("#tabla-reporte tbody");
let filasHtml = "";
for (const estudiante of estudiantes) {
  filasHtml += generarFilaReporte(estudiante);
}
cuerpoTabla.innerHTML = filasHtml;

// --- Resumen final usando funciones ---
function contarPorClasificacion(listaEstudiantes) {
  let aprobados = 0;
  for (const est of listaEstudiantes) {
    const promedio = calcularPromedio(est.notas);
    if (clasificar(promedio) === "Aprobado") {
      aprobados++;
    }
  }
  return aprobados;
}

const totalAprobados = contarPorClasificacion(estudiantes);
document.getElementById("resumen").textContent =
  `${totalAprobados} de ${estudiantes.length} estudiantes están aprobados.`;

console.log("Estudiantes procesados:", estudiantes);
