// Variavles Globales
let numeroActual = ''
let numeroAnterior = ''
let operador = ''

// Seleccion de Elementos 
const pantalla = document.querySelector('#pantalla')
const botones = document.querySelectorAll('button')
const historial = document.querySelector('#historial')

// Iniciar Todo 
function inicializarCalculadora() {
    botones.forEach((btn) => {
        btn.addEventListener('click', () => {
            const valor = btn.dataset.action || btn.textContent
            manejarEntrada(valor)
        })
    })

    document.addEventListener('keydown', manejarTeclado)
}

// Manejar cualquier entrada (boton o tecla)
function manejarEntrada(valor) {
    if (!isNaN(valor)) {
        agregarNumero(valor)
    } else  if (valor === '+' || valor === '-' || valor === '*' || valor === '/' || valor === '%') {
        agregarOperador(valor)
    } else if (valor === '=' || valor === 'Enter') {
        calcularResultado(valor)
    } else if (valor === 'C') {
        borrarTodo()
    } else if (valor === 'Backspace' || valor === 'backspace') {
        borrarUltimo()
    } else if (valor === '+ / -') {
        cambiarSigno()
    } else if (valor === '.') {
        manejarDecimal()
    }
    actualizarPantalla()
}

function agregarNumero(numero) {
    if (numeroActual === '0' && numero === '0') return;

    if (numeroActual === '0') {
        numeroActual = numero
    } else {
        numeroActual += numero
    }

    if (numeroActual.length > 16) {
        numeroActual = numeroActual.slice(0, 16)
    }
}

function agregarOperador(op) {
    if (numeroActual !== '' && numeroAnterior !== '' && operador !== '') {
        calcularResultado()
    }

    if (numeroActual !== '') {
        numeroAnterior = numeroActual
        operador = op
        numeroActual = ''
    } else if (numeroAnterior !== '') {
        operador = op
    }

    actualizarHistorial()
}

function calcularResultado() {
    let a = Number(numeroAnterior)
    let op = operador
    let b = Number(numeroActual)
    
    if (!isNaN(a) && !isNaN(b) && op !== '') {
        let resultado = operar(a, op, b)
        
        actualizarHistorial(resultado)

        numeroAnterior = resultado.toString()
        numeroActual = ''
        operador = ''
    }
}

function operar(a, op, b) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b !== 0 ? a / b: 'Error';
        case '%': return a % b   
    }
}

function borrarTodo() {
    numeroActual = ''
    numeroAnterior = ''
    operador = ''
    actualizarHistorial()
}

function borrarUltimo() {
    numeroActual = numeroActual.slice(0, -1)
}

function cambiarSigno() {
    if (numeroActual === '') return

    numeroActual = (parseFloat(numeroActual) * -1).toString()
}

function manejarDecimal() {
    if (numeroActual === '') return numeroActual = '0.'

    if (numeroActual.includes('.')) return

    numeroActual += '.'
}

function actualizarPantalla() {
    pantalla.value = numeroActual || numeroAnterior || '0'
}

function actualizarHistorial(resultado = null) {
    if (resultado !== null) {
        historial.textContent = numeroAnterior + operador + numeroActual + '='
    } else {
        historial.textContent = numeroAnterior + operador
    }
}

function manejarTeclado(e) {
    const valor = e.key
    manejarEntrada(valor)

    const btn = [...botones].find(b => 
        b.textContent === valor || b.dataset.action ===  valor
    )

    if (btn) {
        btn.classList.add('active')
        setTimeout(() => btn.classList.remove('active'), 150)
    }
}

inicializarCalculadora()