/* =======================================================
    SERIE DE FIBONACCI
   ======================================================= */

// 1. Conectamos el código con el formulario de HTML usando su ID
let formularioFibonacci = document.getElementById("formulario-crecimiento");

// 2. Hacemos que el formulario "escuche" cuando se apriete el botón
formularioFibonacci.addEventListener("submit", function(evento) {
    
    // para que la pagina no sereinicie sola al enviar el formulario
    evento.preventDefault();

    // el numero que ingresa y lo convertimos a un número entero
    let inputMeses = document.getElementById("meses").value;
    let cantidadMeses = parseInt(inputMeses);

    // Preparamos la caja vacía donde mostraremos la respuesta
    let cajaResultado = document.getElementById("resultado");
    cajaResultado.innerHTML = ""; // La limpiamos por si había algo antes

    // Preparamos las variables iniciales de Fibonacci (0 y 1)
    let a = 0;
    let b = 1;
    let c;
    let textoHTML = "<h4>Población:</h4><ul>";

    // Iniciamos un ciclo (bucle for) que se repetirá la cantidad de meses que ingresaste
    for (let i = 1; i <= cantidadMeses; i++) {
        if (i === 1) {
            // El primer mes siempre es 1
            textoHTML = textoHTML + "<li>Mes 1: " + b + " parejas</li>";
        } else {
            // Sumamos los dos últimos valores para obtener el nuevo
            c = a + b; 
            // Movemos los valores: el número viejo toma el lugar del reciente
            a = b;     
            b = c;     
            // Agregamos el resultado del mes actual a nuestro texto
            textoHTML = textoHTML + "<li>Mes " + i + ": " + b + " parejas</li>";
        }
    }

    textoHTML = textoHTML + "</ul>";

    // Metemos todo el texto construido dentro del HTML
    cajaResultado.innerHTML = textoHTML;
});


/* =======================================================
    LOS NÚMEROS PRIMOS (SEGURIDAD)
   ======================================================= */

// 1. Conectamos el nuevo formulario de números primos usando su ID
let formularioPrimos = document.getElementById("formulario-primos");

// 2. El usuario hace clic en el botón de "Verificar Seguridad"
formularioPrimos.addEventListener("submit", function(evento) {
    
    // Evitamos que la página se recargue
    evento.preventDefault();

    // Obtenemos el valor que escribiste y lo convertimos a número entero
    let inputNumero = document.getElementById("numero-seguridad").value;
    let numero = parseInt(inputNumero);

    // Creamos un contador que nos dirá cuántas veces el número se puede dividir de forma exacta
    let contador = 0;

    // Iniciamos un ciclo for que va a contar desde 1 hasta el número que ingresaste
    for (let i = 1; i <= numero; i++) {
        
        // El símbolo % saca el residuo de la división. 
        // Si el residuo es 0, significa que el número es divisible por 'i'.
        if (numero % i === 0) {
            // Si es divisible, le sumamos 1 a nuestro contador
            contador = contador + 1;
        }
    }

    // Buscamos la caja vacía del HTML donde mostraremos si es primo o no
    let cajaResultadoPrimos = document.getElementById("resultado-primos");

    // UN NÚMERO PRIMO SOLO SE PUEDE DIVIDIR ENTRE 1 Y SÍ MISMO.
    // Por lo tanto, si nuestro contador es igual a 2, significa que el número ES primo.
    if (contador === 2) {
        // Mostramos un mensaje de éxito indicando que es seguro
        cajaResultadoPrimos.innerHTML = "<p>✅ ¡Excelente! El número <strong>" + numero + "</strong> es un número primo. Es seguro para usar como clave.</p>";
    } else {
        // Si el contador es diferente de 2 (se pudo dividir por más números), NO es primo.
        cajaResultadoPrimos.innerHTML = "<p>❌ Advertencia: El número <strong>" + numero + "</strong> no es primo. Intenta con otro para mayor seguridad.</p>";
    }
});