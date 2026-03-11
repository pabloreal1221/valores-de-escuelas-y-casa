// Configuración de música de fondo
const musica = document.getElementById('musicaFondo');
const btnMusica = document.getElementById('btnMusica');
let musicaActivada = false;
musica.volume = 0.3;

// Configuración de audio de instrucciones
const audioInstrucciones = document.getElementById('audioInstrucciones');
const btnAudioCompleto = document.getElementById('btnAudioCompleto');
const btnDetenerAudio = document.getElementById('btnDetenerAudio');
const estadoAudio = document.getElementById('estadoAudio');

// Texto de instrucciones para el audio
const textoInstrucciones = `
    ¡Hola amiguito! ¡Bienvenido a la Prueba de Valores más divertida del mundo!
    
    Escucha bien estas instrucciones súper importantes.
    
    Vas a ver una pregunta con un dibujito, y tienes que pensar si la acción es buena o mala.
    
    Si la acción es buena y correcta, presiona el botón SÍ, que es el grande y verde.
    
    Si la acción es mala o incorrecta, presiona el botón NO, que es el grande y rojo.
    
    Cada vez que respondas bien, ¡ganarás una estrella brillante!
    
    Las preguntas son sobre cosas que pasan en tu casa y en tu escuela.
    
    Puedes escuchar música divertida mientras juegas, y si quieres, la puedes apagar o prender con los botones de arriba.
    
    Al final del juego, verás cuántas estrellas ganaste. ¡Intenta conseguir las 10 estrellas!
    
    ¿Estás listo para empezar esta aventura? Presiona el botón EMPEZAR y diviértete aprendiendo valores.
    
    ¡Tú puedes ser un superhéroe de los valores!
`;

// Preguntas del juego
const preguntas = [
    { t: "¿Debo guardar mis juguetes?", i: "🧸", l: "🏠 Casa", c: true, b: "#FF6B6B" },
    { t: "¿Debo compartir mis colores?", i: "🖍️", l: "🏫 Escuela", c: true, b: "#4ECDC4" },
    { t: "¿Está bien gritar en clase?", i: "🔊", l: "🏫 Escuela", c: false, b: "#45B7D1" },
    { t: "¿Ayudo a mamá a limpiar?", i: "🧹", l: "🏠 Casa", c: true, b: "#96CEB4" },
    { t: "¿Puedo rayar las paredes?", i: "✏️", l: "🏠 Casa", c: false, b: "#FFB347" },
    { t: "¿Digo gracias a mi maestra?", i: "👩‍🏫", l: "🏫 Escuela", c: true, b: "#FF6F61" },
    { t: "¿Tiro basura al suelo?", i: "🗑️", l: "🏫 Escuela", c: false, b: "#6A0572" },
    { t: "¿Saludo a mis abuelitos?", i: "👴👵", l: "🏠 Casa", c: true, b: "#AB83A1" },
    { t: "¿Respeto a mis compañeros?", i: "🤝", l: "🏫 Escuela", c: true, b: "#00B8A9" },
    { t: "¿Hago la tarea todos los días?", i: "📚", l: "🏠 Casa", c: true, b: "#F76C6C" }
];

let index = 0;
let estrellas = 0;

// Función para sintetizar voz en español
function hablar(texto, callback) {
    // Detener cualquier síntesis en curso
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9; // Velocidad un poco más lenta para niños
    utterance.pitch = 1.3; // Tono más agudo y divertido
    utterance.volume = 1;
    
    // Buscar voz en español con tono divertido
    function seleccionarVoz() {
        const voces = window.speechSynthesis.getVoices();
        // Intentar encontrar voz femenina en español (más amigable para niños)
        const vozEspañol = voces.find(voz => (voz.lang.includes('es') || voz.lang.includes('ES')) && voz.name.includes('Google'));
        if (vozEspañol) {
            utterance.voice = vozEspañol;
        } else {
            // Buscar cualquier voz en español
            const cualquierVozES = voces.find(voz => voz.lang.includes('es') || voz.lang.includes('ES'));
            if (cualquierVozES) {
                utterance.voice = cualquierVozES;
            }
        }
    }
    
    if (window.speechSynthesis.getVoices().length > 0) {
        seleccionarVoz();
    } else {
        window.speechSynthesis.onvoiceschanged = seleccionarVoz;
    }
    
    // Actualizar estado
    estadoAudio.innerHTML = '🔊 Reproduciendo instrucciones...';
    btnAudioCompleto.classList.add('playing');
    btnAudioCompleto.innerHTML = '⏸️ Reproduciendo...';
    
    utterance.onend = function() {
        estadoAudio.innerHTML = '✅ Instrucciones completadas';
        btnAudioCompleto.classList.remove('playing');
        btnAudioCompleto.innerHTML = '▶️ Escuchar instrucciones completas';
        if (callback) callback();
    };
    
    utterance.onerror = function() {
        estadoAudio.innerHTML = '❌ Error al reproducir';
        btnAudioCompleto.classList.remove('playing');
        btnAudioCompleto.innerHTML = '▶️ Escuchar instrucciones completas';
    };
    
    window.speechSynthesis.speak(utterance);
}

// Función para instrucciones completas
function reproducirInstruccionesCompletas() {
    detenerInstrucciones();
    hablar(textoInstrucciones);
}

// Función para instrucciones rápidas (durante el juego)
function reproducirInstruccionesRapidas() {
    const textoRapido = `
        ¡Recuerda amiguito! 
        Presiona el botón SÍ si lo que ves es algo bueno y correcto.
        Presiona el botón NO si lo que ves es algo malo o incorrecto.
        Gana muchas estrellas respondiendo bien. 
        ¡Tú eres muy inteligente, tú puedes hacerlo!
    `;
    detenerInstrucciones();
    hablar(textoRapido);
}

// Detener instrucciones
function detenerInstrucciones() {
    window.speechSynthesis.cancel();
    estadoAudio.innerHTML = '⏹️ Reproducción detenida';
    btnAudioCompleto.classList.remove('playing');
    btnAudioCompleto.innerHTML = '▶️ Escuchar instrucciones completas';
}

// Funciones de música
function toggleMusica() {
    if (musica.paused) {
        musica.play();
        btnMusica.textContent = '⏸️';
        musicaActivada = true;
    } else {
        musica.pause();
        btnMusica.textContent = '▶️';
        musicaActivada = false;
    }
}

function cambiarVolumen(valor) {
    musica.volume = valor / 100;
}

function empezar() {
    // Detener instrucciones si se están reproduciendo
    detenerInstrucciones();
    
    document.getElementById('pantalla-inicio').style.display = 'none';
    document.getElementById('pantalla-juego').style.display = 'block';
    actualizarPregunta();
    
    // Iniciar música automáticamente con volumen más bajo
    if (!musicaActivada) {
        musica.play().catch(e => console.log('Esperando interacción para música'));
        btnMusica.textContent = '⏸️';
        musicaActivada = true;
    }
    
    // Dar la bienvenida al juego
    setTimeout(() => {
        hablar("¡Comenzamos la aventura! Lee cada pregunta y elige SÍ o NO. ¡Diviértete!");
    }, 500);
}

function actualizarPregunta() {
    if(index < preguntas.length) {
        const p = preguntas[index];
        document.getElementById('pregunta-texto').innerText = p.t;
        document.getElementById('emoji').innerText = p.i;
        document.getElementById('tag').innerText = p.l;
        document.getElementById('tag').style.backgroundColor = p.b;
    } else {
        finalizarJuego();
    }
}

function mostrarFeedback(mensaje, esCorrecto) {
    const feedback = document.createElement('div');
    feedback.className = 'feedback-mensaje';
    feedback.style.background = esCorrecto ? '#4caf50' : '#f44336';
    feedback.style.color = 'white';
    feedback.textContent = mensaje;
    document.body.appendChild(feedback);
    
    // También decirlo en voz alta con entusiasmo
    if (esCorrecto) {
        hablar("¡" + mensaje + " ¡Muy bien!");
    } else {
        hablar(mensaje + " ¡La próxima será!");
    }
    
    setTimeout(() => {
        feedback.remove();
    }, 1500);
}

function validar(opcion) {
    if(index >= preguntas.length) return;

    if(opcion === preguntas[index].c) {
        estrellas++;
        document.getElementById('puntos-cont').innerText = estrellas;
        mostrarFeedback('✅ ¡Excelente! +1 estrella', true);
        
        // Efecto de confeti
        if (typeof confetti !== 'undefined') {
            confetti({ 
                particleCount: 150, 
                spread: 100, 
                origin: { y: 0.6 },
                colors: ['#4caf50', '#ff9800', '#f44336', '#2196f3', '#ffeb3b']
            });
        }
    } else {
        mostrarFeedback('❌ ¡Casi! Recuerda los valores', false);
    }
    
    index++;
    setTimeout(() => {
        actualizarPregunta();
    }, 500);
}

function finalizarJuego() {
    const puntuacionTotal = estrellas;
    const maxPuntuacion = preguntas.length;
    const porcentaje = (puntuacionTotal / maxPuntuacion) * 100;
    
    let mensajeFinal = '';
    let mensajeVoz = '';
    let emojiFinal = '';
    
    if (porcentaje >= 90) {
        mensajeFinal = '🌟 ¡SUPERHÉROE DE LOS VALORES! 🌟';
        mensajeVoz = '¡Felicidades increíbles! Eres un superhéroe de los valores. Obtuviste ' + puntuacionTotal + ' estrellas. Eres el mejor.';
        emojiFinal = '🦸‍♂️🦸‍♀️';
    } else if (porcentaje >= 70) {
        mensajeFinal = '✨ ¡MUY BIEN, CAMPEÓN! ✨';
        mensajeVoz = '¡Muy bien campeón! Sigue practicando valores. Obtuviste ' + puntuacionTotal + ' estrellas. Sigue así.';
        emojiFinal = '🏆';
    } else if (porcentaje >= 50) {
        mensajeFinal = '⭐ ¡PUEDES MEJORAR, INTÉNTALO OTRA VEZ! ⭐';
        mensajeVoz = 'Puedes mejorar. Recuerda siempre practicar los valores. Obtuviste ' + puntuacionTotal + ' estrellas. Tú puedes hacerlo mejor.';
        emojiFinal = '💪';
    } else {
        mensajeFinal = '🌈 ¡SIGUE PRACTICANDO, TÚ PUEDES! 🌈';
        mensajeVoz = 'Sigue practicando amiguito. Tú puedes ser mejor cada día. Obtuviste ' + puntuacionTotal + ' estrellas. ¡No te rindas!';
        emojiFinal = '🌱';
    }

    document.getElementById('pantalla-juego').innerHTML = `
        <div style="animation: aparecer 0.5s ease">
            <h1 style="color:var(--primario); font-size:2.5rem;">${mensajeFinal}</h1>
            <div style="font-size:4rem;">${emojiFinal}</div>
            <div class="puntuacion-final">
                ${'⭐'.repeat(puntuacionTotal)}<br>
                <span style="font-size:2rem;">${puntuacionTotal} de ${maxPuntuacion} estrellas</span>
            </div>
            <h2 style="color:var(--texto);">${Math.round(porcentaje)}% Aciertos</h2>
            <button onclick="location.reload()" class="btn-inicio" style="font-size:1.5rem; padding:15px 30px;">
                🔄 JUGAR OTRA VEZ
            </button>
        </div>
    `;
    
    // Decir el resultado final
    setTimeout(() => {
        hablar(mensajeVoz + ' ¿Quieres jugar otra vez? Presiona el botón para volver a jugar.');
    }, 500);
    
    // Lanzar confeti especial al final
    if (typeof confetti !== 'undefined') {
        for(let i = 0; i < 3; i++) {
            setTimeout(() => {
                confetti({ 
                    particleCount: 200, 
                    spread: 120, 
                    origin: { y: 0.5 },
                    colors: ['#ffd700', '#ff6b6b', '#4ecdc4', '#ff9ff6']
                });
            }, i * 300);
        }
    }
}

// Cargar script de confeti
function cargarConfetti() {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1';
    document.head.appendChild(script);
}
cargarConfetti();

// Iniciar música cuando el usuario interactúe
document.addEventListener('click', function iniciarMusica() {
    if (!musicaActivada) {
        musica.play().catch(e => console.log('Esperando interacción del usuario'));
    }
}, { once: true });

// Mensaje de bienvenida al cargar
window.addEventListener('load', function() {
    setTimeout(() => {
        if (document.getElementById('pantalla-inicio').style.display !== 'none') {
            hablar("¡Hola amiguito! Bienvenido a la Prueba de Valores. Presiona el botón naranja para escuchar las instrucciones completas. ¡Vamos a divertirnos!");
        }
    }, 1000);
});

// Precargar voces
window.speechSynthesis.getVoices();