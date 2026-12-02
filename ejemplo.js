const patrones = {
  digitos: {
    expresion: /^\d+$/,
    ejemplo: '12345',
    sugerencia: 'El texto completo debe estar formado por dígitos del 0 al 9.',
  },
  espacio: {
    expresion: /\s/,
    ejemplo: 'buen día',
    sugerencia: 'Busca al menos un espacio en blanco en el texto.',
  },
  saludo: {
    expresion: /hola/i,
    ejemplo: '¡HOLA, Ana!',
    sugerencia: 'Busca «hola» en el texto, en mayúsculas o minúsculas.',
  },
};

const formulario = document.querySelector('form');
const campoTexto = document.querySelector('#texto');
const sugerencia = document.querySelector('#sugerencia');
const resultado = document.querySelector('#resultado');
const opciones = formulario.elements.patron;

for (const opcion of opciones) {
  opcion.parentElement.querySelector('code').textContent = patrones[opcion.value].expresion;
}

function limpiarResultado() {
  resultado.textContent = '';
  delete resultado.dataset.coincide;
}

function mostrarSugerencia() {
  const patron = patrones[opciones.value];
  campoTexto.placeholder = `Ejemplo: ${patron.ejemplo}`;
  sugerencia.textContent = patron.sugerencia;
  limpiarResultado();
}

formulario.querySelector('fieldset').addEventListener('change', mostrarSugerencia);
campoTexto.addEventListener('input', limpiarResultado);

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const coincide = patrones[opciones.value].expresion.test(campoTexto.value);
  resultado.dataset.coincide = coincide;
  resultado.textContent = coincide ? 'El texto coincide con el patrón.' : 'El texto no coincide con el patrón.';
});

mostrarSugerencia();
