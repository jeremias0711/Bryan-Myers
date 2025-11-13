// Estructura de la historia basada en el archivo .twee
const storyData = {
    "Untitled Passage": {
        text: "Brayan Myers despierta en la playa",
        left: {
            text: "Recuerda que quizo nadar en la playa de noche",
            next: "Recuerda que quizo nadar en la playa de noche"
        },
        right: {
            text: "No recuerda como llegó ahi",
            next: "No recuerda como llegó ahi"
        }
    },
    "Recuerda que quizo nadar en la playa de noche": {
        text: "Recuerda que quizo nadar en la playa de noche",
        left: {
            text: "Amaneció sin ropa",
            next: "Amaneció sin ropa"
        },
        right: {
            text: "Amaneció con ropa",
            next: "Amaneció con ropa"
        }
    },
    "No recuerda como llegó ahi": {
        text: "No recuerda como llegó ahi",
        left: {
            text: "Busca alguien que lo pueda guiar",
            next: "Busca alguien que lo pueda guiar"
        },
        right: {
            text: "Busca su celular",
            next: "Busca su celular"
        }
    },
    "Amaneció sin ropa": {
        text: "Amaneció sin ropa",
        left: {
            text: "Busca ropa",
            next: "Busca ropa"
        },
        right: {
            text: "Se cubre con una hoja de palma",
            next: "Se cubre con una hoja de palma"
        }
    },
    "Amaneció con ropa": {
        text: "Amaneció con ropa",
        left: {
            text: "Fue a buscar comida",
            next: "Fue a buscar comida"
        },
        right: {
            text: "Busca su auto",
            next: "Busca su auto"
        }
    },
    "Busca alguien que lo pueda guiar": {
        text: "Busca alguien que lo pueda guiar",
        left: {
            text: "No encuentra a nadie",
            next: "No encuentra a nadie"
        },
        right: {
            text: "Encuentra a alguien",
            next: "Encuentra a alguien"
        }
    },
    "Busca su celular": {
        text: "Busca su celular",
        left: {
            text: "Encuentra uno pero no es el suyo",
            next: "Encuentra uno pero no es el suyo"
        },
        right: {
            text: "Lo encuetra pero está descargado",
            next: "Lo encuetra pero está descargado"
        }
    },
    "Busca ropa": {
        text: "Busca ropa",
        left: {
            text: "Encuentra una camiseta tirada en la arena",
            next: "Encuentra una camiseta tirada en la arena y se la pone sin mirar"
        },
        right: {
            text: "Encuentra unas prendas viejas entre las rocas",
            next: "Encuentra unas prendas viejas entre las rocas y se las pone sin dudar."
        }
    },
    "Fue a buscar comida": {
        text: "Fue a buscar comida",
        left: {
            text: "Ve un resplandor a lo lejos",
            next: "Ve un resplandor a lo lejos, como si fuera una fruta brillante"
        },
        right: {
            text: "Prueba unas bayas rojas",
            next: "Después de horas caminando sin encontrar nada, Brayan prueba unas bayas rojas que ve entre los arbustos"
        }
    },
    "Busca su auto": {
        text: "Busca su auto",
        left: {
            text: "Lo encuentra parqueado pero sin gasolina",
            next: "Lo encuentra parqueado pero sin gasolina"
        },
        right: {
            text: "No lo encuentra",
            next: "No lo encuentra"
        }
    },
    "Se cubre con una hoja de palma": {
        text: "Se cubre con una hoja de palma",
        left: {
            text: "Empieza a caminar buscando ayuda",
            next: "Empieza a caminar buscando ayuda, pero el viento se lleva su única hoja"
        },
        right: {
            text: "Camina bajo el sol tratando de encontrar refugio",
            next: "Camina bajo el sol tratando de encontrar refugio, pero el calor es insoportable"
        }
    },
    "No encuentra a nadie": {
        text: "No encuentra a nadie",
        left: {
            text: "Camina hacia el norte",
            next: "Camina hacia el norte"
        },
        right: {
            text: "Camina hacia el Sur",
            next: "Camina hacia el Sur"
        }
    },
    "Encuentra a alguien": {
        text: "Encuentra a alguien",
        left: {
            text: "La persona que encuentra es sorda",
            next: "La persona que encuentra es sorda"
        },
        right: {
            text: "La persona que encuentra es ciega",
            next: "La persona que encuentra es ciega"
        }
    },
    "Encuentra uno pero no es el suyo": {
        text: "Encuentra uno pero no es el suyo",
        left: {
            text: "Lo logra desbloquear",
            next: "Lo logra desbloquear"
        },
        right: {
            text: "Llama a emergencias",
            next: "Llama a emergencias"
        }
    },
    "Lo encuetra pero está descargado": {
        text: "Lo encuetra pero está descargado",
        left: {
            text: "Encuentra un cargador tirado",
            next: "Encuentra un cargador tirado"
        },
        right: {
            text: "Lo arroja al mar",
            next: "Lo arroja al mar"
        }
    },
    "Encuentra una camiseta tirada en la arena y se la pone sin mirar": {
        text: "Encuentra una camiseta tirada en la arena y se la pone sin mirar",
        left: {
            text: "Era una medusa gigante",
            next: "Era una medusa gigante la cual lo termina electrocutandohasta morir"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Encuentra unas prendas viejas entre las rocas y se las pone sin dudar.": {
        text: "Encuentra unas prendas viejas entre las rocas y se las pone sin dudar.",
        left: {
            text: "Minutos después siente picazón",
            next: "Minutos después siente picazón por todo el cuerpo la tela estaba llena de hongos tóxicos Brayan Myers muere intoxicado."
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Ve un resplandor a lo lejos, como si fuera una fruta brillante": {
        text: "Ve un resplandor a lo lejos, como si fuera una fruta brillante",
        left: {
            text: "La come sin pensarlo",
            next: "La come sin pensarlo, sin saber que era una granada la cual lo hace explotar en pedazos"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Después de horas caminando sin encontrar nada, Brayan prueba unas bayas rojas que ve entre los arbustos": {
        text: "Después de horas caminando sin encontrar nada, Brayan prueba unas bayas rojas que ve entre los arbustos",
        left: {
            text: "Eran venenosas",
            next: "Eran venenosas asi que muere envenenado lentamente"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Lo encuentra parqueado pero sin gasolina": {
        text: "Lo encuentra parqueado pero sin gasolina",
        left: {
            text: "Busca gasolina",
            next: "Busca gasolina, encuentra una botella con líquido, la vacía sin pensarlo y prende el auto explota al instante carbonizado"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "No lo encuentra": {
        text: "No lo encuentra",
        left: {
            text: "Camina sin rumbo",
            next: "Camina sin rumbo hasta caer en la arena y morir deshidratado"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Empieza a caminar buscando ayuda, pero el viento se lleva su única hoja": {
        text: "Empieza a caminar buscando ayuda, pero el viento se lleva su única hoja",
        left: {
            text: "Corre detrás de ella",
            next: "Corre detrás de ella pero cae a un pozo de arena movediza la cual lo ahoga hasta morir"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Camina bajo el sol tratando de encontrar refugio, pero el calor es insoportable": {
        text: "Camina bajo el sol tratando de encontrar refugio, pero el calor es insoportable",
        left: {
            text: "La hoja no basta",
            next: "La hoja no basta para protegerlo y muere de insolación"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Camina hacia el norte": {
        text: "Camina hacia el norte",
        left: {
            text: "Llega a Korea del Norte",
            next: "Llega a de Korea del Norte y lo fusilan"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Camina hacia el Sur": {
        text: "Camina hacia el Sur",
        left: {
            text: "Llega a Korea del sur",
            next: "Llega a Korea del sur y muere por Covid-19"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "La persona que encuentra es sorda": {
        text: "La persona que encuentra es sorda",
        left: {
            text: "Lo manda hacia un campo minado",
            next: "Al ser sorda también es muda y no le puede avisar que esta en una zona minada por lo que Bryan Myers muere"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "La persona que encuentra es ciega": {
        text: "La persona que encuentra es ciega",
        left: {
            text: "Lo manda en dirección incorrecta",
            next: "Al ser ciega lo manda en la direccion incorrecta hacia un campo minado por lo que Bryan Myers muere"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Lo logra desbloquear": {
        text: "Lo logra desbloquear",
        left: {
            text: "Se da cuenta que es de su novia",
            next: "Se da cuenta que es de su novia, revisa los chats, le da un infarto y muere"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Llama a emergencias": {
        text: "Llama a emergencias",
        left: {
            text: "No le hacen caso",
            next: "No le hacen caso y muere deshidratado"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Encuentra un cargador tirado": {
        text: "Encuentra un cargador tirado",
        left: {
            text: "Intenta cargarlo con agua salada",
            next: "Intenta cargarlo usando el agua salada, el cargador explota y muere"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    "Lo arroja al mar": {
        text: "Lo arroja al mar",
        left: {
            text: "Se arrepiente y lo quiere recoger",
            next: "Se arrepiente y cuando lo quiere recoger se lo come un tiburón"
        },
        right: {
            text: "Siente un fuerte dolor de estómago",
            next: "Siente un fuerte dolor de etómago y termina vomitando conejitos"
        }
    },
    // Finales
    "Era una medusa gigante la cual lo termina electrocutandohasta morir": {
        text: "Era una medusa gigante la cual lo termina electrocutandohasta morir",
        isEnding: true
    },
    "Siente un fuerte dolor de etómago y termina vomitando conejitos": {
        text: "Siente un fuerte dolor de etómago y termina vomitando conejitos",
        isEnding: true
    },
    "La come sin pensarlo, sin saber que era una granada la cual lo hace explotar en pedazos": {
        text: "La come sin pensarlo, sin saber que era una granada la cual lo hace explotar en pedazos",
        isEnding: true
    },
    "Minutos después siente picazón por todo el cuerpo la tela estaba llena de hongos tóxicos Brayan Myers muere intoxicado.": {
        text: "Minutos después siente picazón por todo el cuerpo la tela estaba llena de hongos tóxicos Brayan Myers muere intoxicado.",
        isEnding: true
    },
    "Eran venenosas asi que muere envenenado lentamente": {
        text: "Eran venenosas asi que muere envenenado lentamente",
        isEnding: true
    },
    "Busca gasolina, encuentra una botella con líquido, la vacía sin pensarlo y prende el auto explota al instante carbonizado": {
        text: "Busca gasolina, encuentra una botella con líquido, la vacía sin pensarlo y prende el auto explota al instante carbonizado",
        isEnding: true
    },
    "Camina sin rumbo hasta caer en la arena y morir deshidratado": {
        text: "Camina sin rumbo hasta caer en la arena y morir deshidratado",
        isEnding: true
    },
    "Corre detrás de ella pero cae a un pozo de arena movediza la cual lo ahoga hasta morir": {
        text: "Corre detrás de ella pero cae a un pozo de arena movediza la cual lo ahoga hasta morir",
        isEnding: true
    },
    "La hoja no basta para protegerlo y muere de insolación": {
        text: "La hoja no basta para protegerlo y muere de insolación",
        isEnding: true
    },
    "Llega a de Korea del Norte y lo fusilan": {
        text: "Llega a de Korea del Norte y lo fusilan",
        isEnding: true
    },
    "Llega a Korea del sur y muere por Covid-19": {
        text: "Llega a Korea del sur y muere por Covid-19",
        isEnding: true
    },
    "Al ser sorda también es muda y no le puede avisar que esta en una zona minada por lo que Bryan Myers muere": {
        text: "Al ser sorda también es muda y no le puede avisar que esta en una zona minada por lo que Bryan Myers muere",
        isEnding: true
    },
    "Al ser ciega lo manda en la direccion incorrecta hacia un campo minado por lo que Bryan Myers muere": {
        text: "Al ser ciega lo manda en la direccion incorrecta hacia un campo minado por lo que Bryan Myers muere",
        isEnding: true
    },
    "Se da cuenta que es de su novia, revisa los chats, le da un infarto y muere": {
        text: "Se da cuenta que es de su novia, revisa los chats, le da un infarto y muere",
        isEnding: true
    },
    "No le hacen caso y muere deshidratado": {
        text: "No le hacen caso y muere deshidratado",
        isEnding: true
    },
    "Intenta cargarlo usando el agua salada, el cargador explota y muere": {
        text: "Intenta cargarlo usando el agua salada, el cargador explota y muere",
        isEnding: true
    },
    "Se arrepiente y cuando lo quiere recoger se lo come un tiburón": {
        text: "Se arrepiente y cuando lo quiere recoger se lo come un tiburón",
        isEnding: true
    }
};

// Estado del juego
let currentNode = "Untitled Passage";
let gameHistory = ["Untitled Passage"];

// Función para crear confeti
function createConfetti() {
    const confettiContainer = document.getElementById("confetti-container");
    confettiContainer.innerHTML = ""; // Limpiar confeti anterior
    
    const colors = ["confetti-red", "confetti-yellow", "confetti-blue", "confetti-green", "confetti-purple"];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti", colors[Math.floor(Math.random() * colors.length)]);
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.delay = Math.random() * 0.5 + "s";
        confetti.style.animationDuration = (Math.random() * 2 + 2.5) + "s";
        confettiContainer.appendChild(confetti);
    }
}

// Función para mostrar calavera
function showSkull() {
    const skullOverlay = document.getElementById("skull-overlay");
    skullOverlay.classList.add("active");
    
    // Remover la calavera después de 2 segundos
    setTimeout(() => {
        skullOverlay.classList.remove("active");
    }, 2000);
}

// Limpiar animaciones
function clearAnimations() {
    const confettiContainer = document.getElementById("confetti-container");
    confettiContainer.innerHTML = "";
    
    const skullOverlay = document.getElementById("skull-overlay");
    skullOverlay.classList.remove("active");
}

// Inicializar el juego
function initGame() {
    currentNode = "Untitled Passage";
    gameHistory = ["Untitled Passage"];
    clearAnimations();
    updateDisplay();
}

// Actualizar la pantalla
function updateDisplay() {
    const node = storyData[currentNode];
    
    if (!node) {
        console.error("Nodo no encontrado:", currentNode);
        return;
    }

    // Limpiar animaciones previas
    clearAnimations();

    // Mostrar el texto de la historia
    document.getElementById("storyContent").textContent = node.text;

    // Mostrar los caminos
    const leftPath = document.getElementById("leftPath");
    const rightPath = document.getElementById("rightPath");

    if (node.isEnding) {
        // Si es un final, mostrar mensaje
        leftPath.style.display = "none";
        rightPath.style.display = "none";
        
        const pathsContainer = document.querySelector(".paths-container");
        pathsContainer.innerHTML = `
            <div class="ending-message">
                <p>◆ FIN DE LA HISTORIA ◆</p>
                <p class="ending-text">${node.text}</p>
                <p class="restart-hint">Presiona <span class="restart-key">R</span> para reiniciar</p>
            </div>
        `;
        
        // Mostrar confeti si es el final de los conejitos, calavera si es otro final
        if (node.text.includes("vomitando conejitos")) {
            createConfetti();
        } else {
            showSkull();
        }
    } else {
        // Verificar si hay dos opciones o solo una
        const hasLeft = node.left && node.left.next;
        const hasRight = node.right && node.right.next;
        const pathsContainer = document.querySelector(".paths-container");
        
        if (hasLeft && hasRight) {
            // Dos opciones disponibles
            pathsContainer.innerHTML = `
                <div class="path left-path" id="leftPath">
                    <span class="path-label">◀ IZQUIERDA</span>
                    <p id="leftPathText">${node.left.text}</p>
                </div>
                <div class="path right-path" id="rightPath">
                    <span class="path-label">DERECHA ▶</span>
                    <p id="rightPathText">${node.right.text}</p>
                </div>
            `;
        } else if (hasLeft && !hasRight) {
            // Solo opción izquierda
            pathsContainer.innerHTML = `
                <div class="path left-path" id="leftPath">
                    <span class="path-label">◀ IZQUIERDA</span>
                    <p id="leftPathText">${node.left.text}</p>
                </div>
                <div class="path right-path" id="rightPath">
                    <span class="path-label">DERECHA ▶</span>
                    <p id="rightPathText">Reiniciar Juego</p>
                </div>
            `;
        } else if (!hasLeft && hasRight) {
            // Solo opción derecha
            pathsContainer.innerHTML = `
                <div class="path left-path" id="leftPath">
                    <span class="path-label">◀ IZQUIERDA</span>
                    <p id="leftPathText">Reiniciar Juego</p>
                </div>
                <div class="path right-path" id="rightPath">
                    <span class="path-label">DERECHA ▶</span>
                    <p id="rightPathText">${node.right.text}</p>
                </div>
            `;
        }
    }
}

// Seleccionar camino
function selectPath(direction) {
    const node = storyData[currentNode];
    
    if (node.isEnding) {
        return; // No hacer nada si es un final
    }

    let nextNode = null;
    let isRestart = false;

    if (direction === "left") {
        if (node.left && node.left.next) {
            nextNode = node.left.next;
        } else {
            // Si izquierda no tiene opción, es reinicio
            isRestart = true;
        }
    } else if (direction === "right") {
        if (node.right && node.right.next) {
            nextNode = node.right.next;
        } else {
            // Si derecha no tiene opción, es reinicio
            isRestart = true;
        }
    }

    if (isRestart) {
        restartGame();
    } else if (nextNode && storyData[nextNode]) {
        currentNode = nextNode;
        gameHistory.push(nextNode);
        updateDisplay();
    }
}

// Reiniciar el juego
function restartGame() {
    initGame();
}

// Manejar eventos de teclado
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
        selectPath("left");
    } else if (e.key === "ArrowRight") {
        selectPath("right");
    } else if (e.key.toLowerCase() === "r") {
        restartGame();
    }
});

// Iniciar el juego
window.addEventListener("load", initGame);
