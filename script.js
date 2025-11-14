// Estructura de la historia basada en el archivo .twee (Brayan Myers (ya).twee)
const storyData = {
    "Untitled Passage": {
        text: "Brayan Myers despierta en la playa",
        left: { text: "Recuerda que quizo nadar en la playa de noche", next: "Recuerda que quizo nadar en la playa de noche" },
        right: { text: "No recuerda como llegó ahi", next: "No recuerda como llegó ahi" }
    },
    "Recuerda que quizo nadar en la playa de noche": {
        text: "Recuerda que quizo nadar en la playa de noche",
        left: { text: "Amaneció sin ropa", next: "Amaneció sin ropa" },
        right: { text: "Amaneció con ropa", next: "Amaneció con ropa" }
    },
    "No recuerda como llegó ahi": {
        text: "No recuerda como llegó ahi",
        left: { text: "Busca alguien que lo pueda guiar", next: "Busca alguien que lo pueda guiar" },
        right: { text: "Busca su celular", next: "Busca su celular" }
    },
    "Amaneció sin ropa": {
        text: "Amaneció sin ropa",
        left: { text: "Busca ropa", next: "Busca ropa" },
        right: { text: "Se cubre con una hoja de palma", next: "Se cubre con una hoja de palma" }
    },
    "Amaneció con ropa": {
        text: "Amaneció con ropa",
        left: { text: "Fue a buscar comida", next: "Fue a buscar comida" },
        right: { text: "Busca su auto", next: "Busca su auto" }
    },
    "Busca alguien que lo pueda guiar": {
        text: "Busca alguien que lo pueda guiar",
        left: { text: "No encuentra a nadie", next: "No encuentra a nadie" },
        right: { text: "Encuentra a alguien", next: "Encuentra a alguien" }
    },
    "Busca su celular": {
        text: "Busca su celular",
        left: { text: "Encuentra uno pero no es el suyo", next: "Encuentra uno pero no es el suyo" },
        right: { text: "Lo encuetra pero está descargado", next: "Lo encuetra pero está descargado" }
    },
    "Busca ropa": {
        text: "Busca ropa",
        left: { text: "Encuentra una camiseta tirada en la arena", next: "Encuentra una camiseta tirada en la arena y se la pone sin mirar" },
        right: { text: "Encuentra unas prendas viejas entre las rocas", next: "Encuentra unas prendas viejas entre las rocas y se las pone sin dudar." }
    },
    "Fue a buscar comida": {
        text: "Fue a buscar comida",
        left: { text: "Ve un resplandor a lo lejos", next: "Ve un resplandor a lo lejos, como si fuera una fruta brillante" },
        right: { text: "Encuentra unas vayas rojas en el suelo", next: "Encuentra unas vayas rojas en el suelo" }
    },
    "Busca su auto": {
        text: "Busca su auto",
        left: { text: "Lo encuentra parqueado pero sin gasolina", next: "Lo encuentra parqueado pero sin gasolina" },
        right: { text: "No lo encuentra", next: "No lo encuentra" }
    },
    "Se cubre con una hoja de palma": {
        text: "Se cubre con una hoja de palma",
        left: { text: "El viento se lleva su hoja", next: "El viento se lleva su hoja" },
        right: { text: "Camina y el calor lo agobia", next: "Camina y el calor lo agobia" }
    },
    "No encuentra a nadie": {
        text: "No encuentra a nadie",
        left: { text: "Camina hacia el norte", next: "Camina hacia el norte" },
        right: { text: "Camina hacia el Sur", next: "Camina hacia el Sur" }
    },
    "Encuentra a alguien": {
        text: "Encuentra a alguien",
        left: { text: "La persona que encuentra es sorda", next: "La persona que encuentra es sorda" },
        right: { text: "La persona que encuentra es ciega", next: "La persona que encuentra es ciega" }
    },
    "Encuentra uno pero no es el suyo": {
        text: "Encuentra uno pero no es el suyo",
        left: { text: "Lo logra desbloquear", next: "Lo logra desbloquear" },
        right: { text: "Llama a emergencias", next: "Llama a emergencias" }
    },
    "Lo encuetra pero está descargado": {
        text: "Lo encuetra pero está descargado",
        left: { text: "Encuentra un cargador tirado", next: "Encuentra un cargador tirado" },
        right: { text: "Lo arroja al mar", next: "Lo arroja al mar" }
    },
    "Encuentra una camiseta tirada en la arena y se la pone sin mirar": {
        text: "Encuentra una camiseta tirada en la arena y se la pone sin mirar",
        left: { text: "La camiseta tiene hongos", next: "La camiseta tiene hongos" },
        right: { text: "La camiseta tiene un pulpo venenoso", next: "La camiseta tiene un pulpo venenoso" }
    },
    "Encuentra unas prendas viejas entre las rocas y se las pone sin dudar.": {
        text: "Encuentra unas prendas viejas entre las rocas y se las pone sin dudar.",
        left: { text: "Las prendas tienen hongos", next: "Las prendas tienen hongos" },
        right: { text: "Las prendas están podridas", next: "Las prendas están podridas" }
    },
    "Ve un resplandor a lo lejos, como si fuera una fruta brillante": {
        text: "Ve un resplandor a lo lejos, como si fuera una fruta brillante",
        left: { text: "Corre hacia ella emocionado", next: "Corre hacia ella emocionado" },
        right: { text: "Corre hacia ella inseguro", next: "Corre hacia ella inseguro" }
    },
    "Encuentra unas vayas rojas en el suelo": {
        text: "Encuentra unas vayas rojas en el suelo",
        left: { text: "Las come sin pensarlo", next: "Las come sin pensarlo" },
        right: { text: "Las frota contra su piel", next: "Las frota contra su piel" }
    },
    "Lo encuentra parqueado pero sin gasolina": {
        text: "Lo encuentra parqueado pero sin gasolina",
        left: { text: "Intenta hacer combustible con botellas plásticas", next: "Intenta hacer combustible con botellas platicas" },
        right: { text: "Decide irse a pie", next: "Decide irse a pie" }
    },
    "No lo encuentra": {
        text: "No lo encuentra",
        left: { text: "Encuentra una bici", next: "Encuentra una bici" },
        right: { text: "Encuentra una patineta", next: "Encuentra una patineta" }
    },
    "El viento se lleva su hoja": {
        text: "El viento se lleva su hoja",
        left: { text: "Decide seguir desnudo", next: "Decide seguir desnudo" },
        right: { text: "Se cubre con un pez muerto", next: "Se cubre con un pez muerto" }
    },
    "Camina y el calor lo agobia": {
        text: "Camina y el calor lo agobia",
        left: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Camina hacia el norte": {
        text: "Camina hacia el norte",
        left: { text: "Llega a Korea del norte", next: "Llega a Korea del norte" },
        right: { text: "Llega a una cueva", next: "LLega a una cueva" }
    },
    "Camina hacia el Sur": {
        text: "Camina hacia el Sur",
        left: { text: "Llega a korea de Sur", next: "Llega a korea de Sur" },
        right: { text: "Llega a una cueva", next: "Llega a una cueva" }
    },
    "La persona que encuentra es sorda": {
        text: "La persona que encuentra es sorda",
        left: { text: "Intenta comunicarse pero no le entiende", next: "Intenta comunicarse pero no le entiende" },
        right: { text: "Logra comunicarse por medio de señas", next: "Logra comunicarse por medio de señas" }
    },
    "La persona que encuentra es ciega": {
        text: "La persona que encuentra es ciega",
        left: { text: "Se va", next: "Se va" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Lo logra desbloquear": {
        text: "Lo logra desbloquear",
        left: { text: "Tiene poca bateria", next: "Tiene poca bateria" },
        right: { text: "No tiene señal", next: "No tiene señal" }
    },
    "Llama a emergencias": {
        text: "Llama a emergencias",
        left: { text: "Le contesta un hombre", next: "Le contesta un hombre" },
        right: { text: "Le contesta una mujer", next: "le contesta una mujer" }
    },
    "Encuentra un cargador tirado": {
        text: "Encuentra un cargador tirado",
        left: { text: "Encuentra una papa tirada e intenta cargarlo con ella", next: "Encuentra una papa tirada e intenta cargarlo con ella" },
        right: { text: "Intenta cargar el celular usando el agua del mar", next: "Intenta cargar el celular usando el agua del mar" }
    },
    "Lo arroja al mar": {
        text: "Lo arroja al mar",
        left: { text: "Al arrojarlo ve un barco a lo lejos", next: "Al arrojarlo ve un barco a lo lejos" },
        right: { text: "Al arrojarlo ve un helicoptero a lo lejos", next: "Al arrojarlo ve un helicoptero a lo lejos" }
    },
    "La camiseta tiene hongos": {
        text: "La camiseta tiene hongos",
        left: { text: "Muere intoxicado", next: "Muere intoxicado" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "La camiseta tiene un pulpo venenoso": {
        text: "La camiseta tiene un pulpo venenoso",
        left: { text: "Muere intoxicado", next: "Muere intoxicado" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Las prendas tienen hongos": {
        text: "Las prendas tienen hongos",
        left: { text: "Muere intoxicado", next: "Muere intoxicado" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Las prendas están podridas": {
        text: "Las prendas están podridas",
        left: { text: "Le da gangrena y muere", next: "Le da gangrena y muere" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Corre hacia ella emocionado": {
        text: "Corre hacia ella emocionado",
        left: { text: "Decide comersela", next: "Decide comersela" },
        right: { text: "Decide guardarla", next: "Decide guardarla" }
    },
    "Corre hacia ella inseguro": {
        text: "Corre hacia ella inseguro",
        left: { text: "Al verla desconfia", next: "Al verla desconfia" },
        right: { text: "Decide comersela", next: "Decide comersela" }
    },
    "Las come sin pensarlo": {
        text: "Las come sin pensarlo",
        left: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" },
        right: { text: "Muere intoxicado", next: "Muere intoxicado" }
    },
    "Las frota contra su piel": {
        text: "Las frota contra su piel",
        left: { text: "Le da alergia y las bota", next: "Le da alergia y las bota" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Intenta hacer combustible con botellas platicas": {
        text: "Intenta hacer combustible con botellas platicas",
        left: { text: "No lo logra", next: "No lo logra" },
        right: { text: "Lo logra", next: "Lo logra" }
    },
    "Decide irse a pie": {
        text: "Decide irse a pie",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },
    "Encuentra una bici": {
        text: "Encuentra una bici",
        left: { text: "La usa y llega a una casa", next: "La usa y llega a una casa" },
        right: { text: "No la usa y muere deshidratado", next: "No la usa y muere deshidratado" }
    },
    "Encuentra una patineta": {
        text: "Encuentra una patineta",
        left: { text: "La usa y llega a una casa", next: "La usa y llega a una casa" },
        right: { text: "No la usa y muere deshidratado", next: "No la usa y muere deshidratado" }
    },
    "Decide seguir desnudo": {
        text: "Decide seguir desnudo",
        left: { text: "Encuentra personas", next: "Encuentra personas" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },
    "Se cubre con un pez muerto": {
        text: "Se cubre con un pez muerto",
        left: { text: "Le da gangrena y muere", next: "Le da gangrena y muere" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Llega a Korea del norte": {
        text: "Llega a Korea del norte",
        left: { text: "Encuentra civiles y va hacia ellos", next: "Encuentra civiles y va hacia ellos" },
        right: { text: "Encuentra militares y va hacia ellos", next: "Encuentra militares y va hacia ellos" }
    },
    "LLega a una cueva": {
        text: "LLega a una cueva",
        left: { text: "En la cueva hay un oso", next: "En la cueva hay un oso" },
        right: { text: "En la cueva hay un auto", next: "En la cueva hay un auto" }
    },
    "Llega a korea de Sur": {
        text: "Llega a korea de Sur",
        left: { text: "Encuentra civiles y va hacia ellos", next: "Encuentra civiles y va hacia ellos" },
        right: { text: "Encuentra militares y va hacia ellos", next: "Encuentra militares y va hacia ellos" }
    },
    "Llega a una cueva": {
        text: "Llega a una cueva",
        left: { text: "En la cueva hay un oso", next: "En la cueva hay un oso" },
        right: { text: "En la cueva hay un auto", next: "En la cueva hay un auto" }
    },
    "Intenta comunicarse pero no le entiende": {
        text: "Intenta comunicarse pero no le entiende",
        left: { text: "Por la desesperación, ataca al sordo", next: "Por la deseperación, ataca al sordo" },
        right: { text: "La persona sale corriendo", next: "La persona sale corriendo" }
    },
    "Logra comunicarse por medio de señas": {
        text: "Logra comunicarse por medio de señas",
        left: { text: "La persona lo ayuda y lo lleva a su casa", next: "La persona lo ayuda y lo lleva a su casa" },
        right: { text: "La persona lo ayuda y lo lleva con la policia", next: "La persona lo ayuda y lo lleva con la policia" }
    },
    "Tiene poca bateria": {
        text: "Tiene poca bateria",
        isEnding: true
    },
    "No tiene señal": {
        text: "No tiene señal",
        left: { text: "Decide caminar sin rumbo", next: "Decide caminar sin rumbo" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Le contesta un hombre": {
        text: "Le contesta un hombre",
        left: { text: "Cree que es una broma", next: "Cree que es una broma" },
        right: { text: "Le pide su ubicación", next: "Le pide su ubicación" }
    },
    "le contesta una mujer": {
        text: "le contesta una mujer",
        left: { text: "Cree que es una broma", next: "Cree que es una broma" },
        right: { text: "Le pide su ubicación", next: "Le pide su ubicación" }
    },
    "Encuentra una papa tirada e intenta cargarlo con ella": {
        text: "Encuentra una papa tirada e intenta cargarlo con ella",
        left: { text: "No funciona y explota", next: "No funciona y explota" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Intenta cargar el celular usando el agua del mar": {
        text: "Intenta cargar el celular usando el agua del mar",
        left: { text: "No funciona y explota", next: "No funciona y explota" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Al arrojarlo ve un barco a lo lejos": {
        text: "Al arrojarlo ve un barco a lo lejos",
        left: { text: "No puede hacer señales de ayuda sin celular", next: "No puede hacer señales de ayuda sin celular" },
        right: { text: "Empieza a gritar", next: "Empieza a gritar" }
    },
    "Al arrojarlo ve un helicoptero a lo lejos": {
        text: "Al arrojarlo ve un helicoptero a lo lejos",
        left: { text: "No puede hacer señales de ayuda sin celular", next: "No puede hacer señales de ayuda sin celular" },
        right: { text: "Empieza a gritar", next: "Empieza a gritar" }
    },
    "Al verla desconfia": {
        text: "Al verla desconfia",
        left: { text: "No la come y con el tiempo llega a su casa", next: "No la come y con el tiempo llega a su casa" },
        right: { text: "Decide comersela", next: "Decide comersela" }
    },
    "Decide comersela": {
        text: "Decide comersela",
        left: { text: "Muere intoxicado", next: "Muere intoxicado" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Decide guardarla": {
        text: "Decide guardarla",
        left: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" },
        right: { text: "No la come y con el tiempo llega a su casa", next: "No la come y con el tiempo llega a su casa" }
    },
    "Le da alergia y las bota": {
        text: "Le da alergia y las bota",
        left: { text: "No la come y con el tiempo llega a su casa", next: "No la come y con el tiempo llega a su casa" },
        right: { text: "No la come y con el tiempo llega a su casa", next: "No la come y con el tiempo llega a su casa" }
    },
    "No lo logra": {
        text: "No lo logra",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },
    "Lo logra": {
        text: "Lo logra",
        left: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" },
        right: { text: "Lo enciende y va hacia su casa", next: "Lo enciende y va hacia su casa" }
    },
    "La usa y llega a una casa": {
        text: "La usa y llega a una casa",
        left: { text: "Lo ayudan y logra volver a su casa", next: "Lo ayudan y logra volver a su casa" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "No la usa y muere deshidratado": {
        text: "No la usa y muere deshidratado",
        isEnding: true
    },
    "Encuentra personas": {
        text: "Encuentra personas",
        left: { text: "Lo creen loco y lo arrojan al mar", next: "Lo creen loco y lo arrojan al mar" },
        right: { text: "Lo ayudan y logra volver a su casa", next: "Lo ayudan y logra volver a su casa" }
    },
    "En la cueva hay un oso": {
        text: "En la cueva hay un oso",
        left: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" },
        right: { text: "El oso lo mata", next: "El oso lo mata" }
    },
    "En la cueva hay un auto": {
        text: "En la cueva hay un auto",
        left: { text: "Lo enciende y va hacia su casa", next: "Lo enciende y va hacia su casa" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Encuentra civiles y va hacia ellos": {
        text: "Encuentra civiles y va hacia ellos",
        left: { text: "Lo ayudan y logra volver a su casa", next: "Lo ayudan y logra volver a su casa" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Encuentra militares y va hacia ellos": {
        text: "Encuentra militares y va hacia ellos",
        left: { text: "Lo creen loco y lo arrojan al mar", next: "Lo creen loco y lo arrojan al mar" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Por la deseperación, ataca al sordo": {
        text: "Por la deseperación, ataca al sordo",
        left: { text: "El sordo se defiende y lo mata", next: "El sordo se defiende y lo mata" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "La persona sale corriendo": {
        text: "La persona sale corriendo",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },
    "Cree que es una broma": {
        text: "Cree que es una broma",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },
    "Le pide su ubicación": {
        text: "Le pide su ubicación",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },
    "No funciona y explota": {
        text: "No funciona y explota",
        left: { text: "Muere por la explosion", next: "Muere por la explosion" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "No puede hacer señales de ayuda sin celular": {
        text: "No puede hacer señales de ayuda sin celular",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },
    "Empieza a gritar": {
        text: "Empieza a gritar",
        left: { text: "No lo escuchan", next: "No lo escuchan" },
        right: { text: "Lo escuchan", next: "Lo escuchan" }
    },
    "No lo escuchan": {
        text: "No lo escuchan",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },
    "Lo escuchan": {
        text: "Lo escuchan",
        left: { text: "Lo recogen y lo llevan a su casa", next: "Lo recogen y lo llevan a su casa" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Decide caminar sin rumbo": {
        text: "Decide caminar sin rumbo",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Logra encontrar civilización", next: "Logra encontrar civilización" }
    },
    "Lo creen loco y lo arrojan al mar": {
        text: "Lo creen loco y lo arrojan al mar",
        left: { text: "Muere ahogado", next: "Muere ahogado" },
        right: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    },
    "Se va": {
        text: "Se va",
        left: { text: "Después de muchos días muere deshidratado", next: "Después de muchos dias muere deshidratado" },
        right: { text: "Después de muchos días muere ensolado", next: "Después de muchos dias muere ensolado" }
    },

    // FINALES
    "Después de muchos dias muere deshidratado": {
        text: "Después de muchos dias muere deshidratado",
        isEnding: true
    },
    "Después de muchos dias muere ensolado": {
        text: "Después de muchos dias muere ensolado",
        isEnding: true
    },
    "Muere intoxicado": {
        text: "Muere intoxicado",
        isEnding: true
    },
    "Le da gangrena y muere": {
        text: "Le da gangrena y muere",
        isEnding: true
    },
    "El oso lo mata": {
        text: "El oso lo mata",
        isEnding: true
    },
    "El sordo se defiende y lo mata": {
        text: "El sordo se defiende y lo mata",
        isEnding: true
    },
    "Muere por la explosion": {
        text: "Muere por la explosion",
        isEnding: true
    },
    "Muere ahogado": {
        text: "Muere ahogado",
        isEnding: true
    },
    "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos": {
        text: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos",
        isEnding: true
    },
    "Lo recogen y lo llevan a su casa": {
        text: "Lo recogen y lo llevan a su casa",
        isEnding: true
    },
    "Lo ayudan y logra volver a su casa": {
        text: "Lo ayudan y logra volver a su casa",
        isEnding: true
    },
    "No la come y con el tiempo llega a su casa": {
        text: "No la come y con el tiempo llega a su casa",
        isEnding: true
    },
    "Lo enciende y va hacia su casa": {
        text: "Lo enciende y va hacia su casa",
        isEnding: true
    },
    "La persona lo ayuda y lo lleva a su casa": {
        text: "La persona lo ayuda y lo lleva a su casa",
        isEnding: true
    },
    "La persona lo ayuda y lo lleva con la policia": {
        text: "La persona lo ayuda y lo lleva con la policia",
        isEnding: true
    },
    "Logra encontrar civilización": {
        text: "Logra encontrar civilización",
        left: { text: "Siente un fuerte dolor de estómago", next: "En ese momento siente un fuerte dolor de estómago y termina vomitando conejitos" }
    }
};

// Estado del juego
let currentNode = "Untitled Passage";
let gameHistory = ["Untitled Passage"];
let score = 0;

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

// Función para mostrar mensaje de la casa
function showHouseMessage() {
    const messageOverlay = document.getElementById("house-message");
    messageOverlay.classList.add("active");
    // Crear emojis de asombro
    createEmojis();
    
    // Remover el mensaje y emojis después de 3 segundos
    setTimeout(() => {
        messageOverlay.classList.remove("active");
        clearEmojis();
    }, 3000);
}

// Limpiar animaciones
function clearAnimations() {
    const confettiContainer = document.getElementById("confetti-container");
    confettiContainer.innerHTML = "";
    
    const skullOverlay = document.getElementById("skull-overlay");
    skullOverlay.classList.remove("active");
    
    const messageOverlay = document.getElementById("house-message");
    messageOverlay.classList.remove("active");

    // Limpiar emojis
    clearEmojis();
}

// Crear emojis de asombro
function createEmojis() {
    const emojiContainer = document.getElementById("emoji-container");
    emojiContainer.innerHTML = "";
    const emojis = ["😲","😯","😮","🤩","😳"];
    for (let i = 0; i < 30; i++) {
        const el = document.createElement('div');
        el.className = 'emoji';
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        // posición horizontal aleatoria
        el.style.left = Math.random() * 100 + '%';
        // posición vertical inicial aleatoria cerca de la mitad-baja
        el.style.top = (60 + Math.random() * 30) + '%';
        // duración y delay aleatorio
        const dur = (Math.random() * 1.5) + 1.8;
        el.style.animationDuration = dur + 's';
        el.style.animationDelay = (Math.random() * 0.4) + 's';
        emojiContainer.appendChild(el);
    }
}

function clearEmojis() {
    const emojiContainer = document.getElementById("emoji-container");
    if (emojiContainer) emojiContainer.innerHTML = '';
}

// Actualizar puntuación en pantalla
function updateScoreDisplay() {
    document.getElementById("score").textContent = score;
}

// Inicializar el juego
function initGame() {
    currentNode = "Untitled Passage";
    gameHistory = ["Untitled Passage"];
    score = 0;
    clearAnimations();
    updateScoreDisplay();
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
        
        // Mostrar confeti si es el final de los conejitos
        if (node.text.includes("vomitando conejitos")) {
            createConfetti();
            score -= 10000; // Restar 10000 puntos
        } 
        // Mostrar mensaje de la casa si es un final de la casa
        else if (node.text.includes("casa")) {
            showHouseMessage();
            score += 3000; // Sumar 3000 puntos
        }
        // Mostrar calavera si es otro final
        else {
            showSkull();
        }
        
        updateScoreDisplay();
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
            attachPathClicks();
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
            attachPathClicks();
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
            attachPathClicks();
        }
    }
}

// Adjuntar manejadores de click/tap a las opciones después de renderizar
function attachPathClicks() {
    const leftEl = document.getElementById('leftPath');
    const rightEl = document.getElementById('rightPath');

    if (leftEl) {
        leftEl.style.cursor = 'pointer';
        leftEl.onclick = () => selectPath('left');
        leftEl.ontouchstart = (e) => { e.preventDefault(); selectPath('left'); };
    }
    if (rightEl) {
        rightEl.style.cursor = 'pointer';
        rightEl.onclick = () => selectPath('right');
        rightEl.ontouchstart = (e) => { e.preventDefault(); selectPath('right'); };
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
        score += 500; // Sumar 500 puntos por cada opción tomada
        updateScoreDisplay();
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
