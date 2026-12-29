const productos = [
    // 1. DILDOS
    {
        id: 1,
        nombre: "Dildo geminis carne",
        categoria: "dildos",
        precio: 18700,
        imagenes: [
            "img/dildogeminiscarne.jpg",
            "img/dildogeminiscarne1.jpg"
        ],
        descripcion: "Silicona médica flexible, 18,5 cm de largo total y 4,5 cm de diámetro, compatible con arnes color: piel blanco",
        colores: ["Piel"]
    },
    {
        id: 2,
        nombre: "Dildo Bananin con sopapa",
        categoria: "dildos",
        precio: 21200,
        imagenes: [
            "img/dildo-bananin-negro1.jpg",
            "img/dildo-bananin-negro.jpg"
        ],
        descripcion: "Posee una textura siliconada que se adapta la temperatura corporal, Su forma anatómica y sus venas intensificarán el momento de placer incluye sopapa y es compatible con arnes medidas: 21cm x 3,5 cm color: piel negro"
    },
    {
        id: 3,
        nombre: "Dildo Chase Hunter piel",
        categoria: "dildos",
        precio: 26300,
        imagenes: [
            "img/dildochasehunter.jpg",
            "img/dildochasehunter2.jpg",
            "img/dildochasehunter1.jpg"
        ],
        descripcion: "Material CyberSkin (textura súper realista, flexible y de tacto templado) con detalles anatómicos marcados (venas y glande), Base con ventosa potente para fijar en surfaces lisas o usar con arnés. Usar solo lubricante a base de agua y aplicar polvo renovador (o almidón de maíz) tras lavarlo para mantener la suavidad. Dimensiones : 17cm de largo x 4 cm de ancho"
    },
    // 2. ESTIMULADORES Y VIBRADORES
    {
        id: 4,
        nombre: "Vibrador Americano",
        categoria: "estimuladores-vibradores",
        precio: 24300,
        imagenes: [
            "img/vibrador-americano-negro.jpg",
            "img/vibrador-americano-blanco.jpg"
        ],
        descripcion: "Juguete erótico de diseño flexible de silicona, textura suave, venas marcadas y glande pronunciado que entregan todo el placer. Este maravilloso juguete puede ser usado solo o en pareja, Vibración regulable de fácil y rápido manejo. Medida: 17,5 cm de largo por 4,5 cm de ancho aprox.(Lleva 2 pilas AA NO INCLUIDAS)",
        colores: ["Piel Blanca", "Piel Negra"]
    },
    {
        id: 18,
        nombre: "Estimulador doble 30 funciones",
        categoria: "estimuladores-vibradores",
        precio: 34400,
        imagenes: [
            "img/estimulador-doble-pilas.jpg",
            "img/estimulador-doble-pilas1.jpg",
            "img/estimulador-doble-pilas2.jpg",
            "img/estimulador-doble-pilas3.jpg"
        ],
        descripcion: "Consolador vibrador dual Pretty Love Hyman, con doble motor. Tiene 30 funciones de vibración, mide 20 cm de largo por 3,2 cm de diámetro y usa 2 pilas AAA (no incluidas).",
        colores: ["rosa"]
    },
    {
        id: 20,
        nombre: "Vibrador Pretty Love Punto G BECK",
        categoria: "estimuladores-vibradores",
        precio: 35500,
        imagenes: [
            "img/estimulador-vibrador-puntog.jpg",
            "img/estimulador-vibrador-puntog1.jpg",
            "img/estimulador-vibrador-puntog2.jpg"
        ],
        descripcion: "Vibrador de tamaño discreto, pero potente. Por su diseño, es ideal para estimular en una sutil penetración, pero también gracias a la suavidad de la silicona, es perfecto para el estímulo externo. Posee 10 funciones. No solo la velocidad es ajustable, también las diferentes frecuencias de vibración, como las pulsaciones, escaladas, combinaciones, etc. Sumergible. lleva 1 pila 'AAA' (no incluida). Medidas: Largo: 12.5 cm. Diámetro: 2 cm",
        colores: ["rosa"]
    },
    // 3. BALAS Y HUEVOS VIBRADORES
    {
        id: 21,
        nombre: "Huevo recargable a Control Remoto con APP",
        categoria: "balas-huevos",
        precio: 50400,
        imagenes: [
            "img/huevo-vibrador-app.jpg",
            "img/huevo-vibrador-app1.jpg",
            "img/huevo-vibrador-app2.jpg"
        ],
        descripcion: "Vibrador portátil para bragas: el diseño portátil hace que sea seguro permanecer en tus bragas, y su diseño silencioso es perfecto para que lo disfrutes en público. Control de aplicaciones dentro de los 10 metros, experimente una ola de emoción en cualquier momento y en cualquier lugar. Esta bala vibradora maximiza la masturbación y te ayuda a obtener placer sexual, para que solo tengas que disfrutar de esta emocionante aventura. Material Premium: vibrador 100% impermeable para estimulación compartida durante el coito o la masturbación. Está hecho de material de silicona médica seguro, suave, delicado y agradable para la piel, lo que le brinda un toque sedoso.",
        colores: ["Fucsia"]
    },
    {
        id: 32,
        nombre: "Bala Vibradora Recargable USB - Control Inalámbrico, 10 Ritmos, Textura Soft Touch",
        categoria: "balas-huevos",
        precio: 31000,
        imagenes: [
            "img/bala-usb-control.jpg",
            "img/bala-usb-control1.jpg",
            "img/bala-usb-control2.jpg",
        ],
        descripcion: " Características Esenciales y Tecnología de Vanguardia Control Remoto Inalámbrico: Disfrutá de total libertad con el mando a distancia que maneja todas las funciones y modos de vibración. Perfecto para jugar en pareja o para un manejo cómodo y sin interrupciones. 10 Modos de Vibración: Elegí entre 10 frecuencias diferentes, que van desde vibraciones suaves hasta intensas, pensadas para adaptarse a todos los niveles de sensibilidad y deseo. Tamaño Portátil y Discreto: Con apenas 7.9 cm de largo y un diseño ultra compacto, podés llevarla en tu bolso sin que ocupe espacio ni llame la atención. Ideal para viajes y escapadas. Recargable por USB: Olvidate de las pilas desechables. Esta bala se recarga fácilmente con un cable USB, para que siempre esté lista cuando la necesites. Resistente al Agua (Waterproof): Sumergila sin preocupaciones y limpiála con total comodidad, para que tu experiencia sea siempre segura y placentera.",
        colores: ["Negro"]
    },
    {
        id: 33,
        nombre: "Mini Bala Estimuladora Con Vibración",
        categoria: "balas-huevos",
        precio: 10500,
        imagenes: [
            "img/mini-bala-pila.jpg",
            "img/mini-bala-pila1.jpg",
            "img/mini-bala-pila2.jpg"
        ],
        descripcion: "Mini bala vibradora para mujer.Posee 1 nivel de vibración. Podés estimular el clítoris, punto G, Pezones. Viene en colores variados: Rosa, Blanco. (Según disponibilidad). Medidas: Largo 9 cm Diámetro: 1,5 cm Aprox. Usa 1 Pila AAA. (NO INCLUIDA)."
    },
    // 4. SUCCIONADORES
    {
        id: 5,
        nombre: "Succionador de Clítoris por Ondas 10 funciones",
        categoria: "succionadores",
        precio: 25800,
        imagenes: [
            "img/succionador-pila-diezfunciones.jpg",
            "img/succionador-pila-diezfunciones1.jpg",
            "img/succionador-pila-diezfunciones2.jpg"
        ],
        descripcion: "Este vibrador de succión del clítoris con ondas de presión y la vibración te permitirán disfrutar de un placer completo con un final MUY feliz Tiene 10 modos intensidades. Además de estimular tu clítoris lo podés usar también para estimular y succionar tus pezones"
    },
    // 5. ANALES
    {
        id: 22,
        nombre: "Plug Anal Metálico corazon SMALL ",
        categoria: "anales",
        precio: 15500,
        imagenes: [
            "img/plug-anal-corazon-small.jpg",
            "img/plug-anal-corazon-small1.jpg"
        ],
        descripcion: "Acero inoxidable pulido de forma anatómica con cristal en forma de corazon en la base tamaño pequeño.",
        colores: ["Joya Roja", "Joya Azul", "Joya Transparente"]
    },
    {
        id: 28,
        nombre: "Estaca Dilatadora Anal",
        categoria: "anales",
        precio: 13900,
        imagenes: [
            "img/estaca-anal-maciza.jpg",
            "img/estaca-anal-maciza1.jpg",
            "img/estaca-anal-maciza2.jpg"
        ],
        descripcion: "Este plug anal con diseño chico y macizo, cónico ascendente inexpulsable, bien lubricado, se abrirá paso sin problemas, gracias a su deslizante material de silicona, ayudándote a alcanzar ese punto que siempre has buscado. Material: Silicona Medidas: 9cm de largo x 3cm de ancho (en base) ",
        colores: ["Piel", "Negro", "Rojo"]
    },
    {
        id: 29,
        nombre: "Masajeador Prostatico Rim Raider",
        categoria: "anales",
        precio: 18900,
        imagenes: [
            "img/masajeador-prostatico-rimraider.jpg",
            "img/masajeador-prostatico-rimraider1.jpg"
        ],
        descripcion: "Dilatador prostático de punta gruesa en ángulo para facilitar su llegada a la próstata. 100% de silicona, superficie lisa y suave, inexpulsable. Medidas: 15 cm x 5 cm aproximadamente. ",
        colores: ["Piel", "Negro"]
    },
    {
        id: 30,
        nombre: "Dilatador Anal Escalonado Inexpulsable",
        categoria: "anales",
        precio: 13500,
        imagenes: [
            "img/dilatador-anal-escalonado.jpg"
        ],
        descripcion: " Dilatador anal inexpulsable, diseñado para una mejor dilatación, progresiva con esferas de diferentes tamaños que puedes alternar, sin dolor y que a la vez resulte estimulante. Material: Silicona Medidas: 16 cm x 3 cm aproximadamente.",
        colores: ["Negro"]
    },
    {
        id: 31,
        nombre: "Plug Anal Rosa Metalico Joya Small Dilatador Hipoalergénico",
        categoria: "anales",
        precio: 13200,
        imagenes: [
            "img/plug-anal-metalrosa.jpg",
            "img/plug-anal-metalrosa1.jpg"
        ],
        descripcion: "Material Hipoalergénico: Fabricado en Metal Quirúrgico (acero inoxidable de alta calidad), es no poroso, fácil de limpiar y seguro para el cuerpo. Juego de Temperatura: El metal retiene la temperatura, permitiendo crear experiencias únicas al calentar (con agua tibia) o enfriar (con agua fría) el plug antes de usarlo. Diseño Cónico para Talla S: Su forma cónica facilita la inserción suave y gradual, siendo un tamaño ideal para la exploración inicial. Estimulación Concentrada: Proporciona un placer de llenado firme, ideal para la estimulación de la próstata (en hombres).Medidas Exactas (Talla S): Largo Total: 7.0 cm Diámetro Máximo: 2.7 cm Ancho de la Base (Aprox.): 2.7 cm",
        colores: ["Rosa c/ joya Transparente"]
    },
    // 6. FUNDAS PENEANAS
    {
        id: 19,
        nombre: "Funda Pene Engrosador Pretty Love Gerd",
        categoria: "fundas-peneanas",
        precio: 17900,
        imagenes: [
            "img/funda-peneana-gerb.jpg",
            "img/funda-peneana-gerb1.jpg",
            "img/funda-peneana-gerb2.jpg"
        ],
        descripcion: "Esta funda para el pene está diseñada para colocarse fácilmente y brindarte el impulso que deseas. Además, tiene la apariencia de un pene real. Es ideal para lograr una longitud adicional que puede beneficiarte a ti y a tu pareja. Con la correa alrededor de los testículos, lograrás una eyaculación más intensa y prolongada, alcanzando el clímax más explosivo que jamás hayas imaginado. material lavable",
        colores: ["Piel"]
    },
    // 7. ANILLOS VIBRADORES
    {
        id: 25,
        nombre: "Anillo Erector Doble",
        categoria: "anillos-vibradores",
        precio: 14700,
        imagenes: [
            "img/anillo-erector-doble.jpg",
            "img/anillo-erector-doble1.jpg"
        ],
        descripcion: "diseñado para potenciar la experiencia y prolongar el placer. Fabricado con silicona suave y flexible, se adapta cómodamente para ofrecer mayor firmeza y resistencia durante el encuentro. Su diseño ergonómico permite una doble acción que estimula y mejora la circulación, garantizando sensaciones intensas y duraderas.",
        colores: ["Negro"]
    },
    {
        id: 26,
        nombre: "Anillo Extra Orgasmico",
        categoria: "anillos-vibradores",
        precio: 22200,
        imagenes: [
            "img/anillo-orgasmico-rojo.jpg",
            "img/anillo-orgasmico-rojo1.jpg"
        ],
        descripcion: "Anillo Erector, diseño de silicona, flexible, con línea pronunciada en la parte superior para facilitar el contacto con el clítoris, y tachas pronunciadas para estimular el exterior de la vagina, la vibración propia del anillo hará que el placer lo tenga tanto él como ella al tocar justo el clítoris. cuenta con una velocidad de vibración regulable a control.",
        colores: ["Rojo"]
    },
    {
        id: 27,
        nombre: "Anillo Erector El Torito",
        categoria: "anillos-vibradores",
        precio: 22900,
        imagenes: [
            "img/anillo-erector-torito.jpg",
            "img/anillo-erector-torito1.jpg"
        ],
        descripcion: " Suave anillo de silicona mejora la erección en el hombre al mantener erecto el Pene, la cabeza y los cuernos de Toro acarician el clítoris provocando una sensación de Placer extremo según la velocidad de su vibrador incorporado con regulador de intensidad. ",
        colores: ["Rojo", "Azul"]
    },
    // 8. ESPOSAS, TOBILLERAS, ARNES
    {
        id: 6,
        nombre: "Esposas de cuero Acolchadas",
        categoria: "esposas-tobilleras-arnes",
        precio: 14300,
        imagenes: [
            "img/esposas-peluche-rojo1.jpg",
            "img/esposas-peluche-rojo.jpg",
            "img/esposas-peluche-rojo2.jpg"
        ],
        descripcion: "Esposas de cuero negro, regulables con forro interno de peluche color Fucsia cierre con mosquetones. 4.7 cm de ancho.",
        colores: ["Negro y Fucsia"]
    },
    {
        id: 13,
        nombre: "Esposas anchas de eco cuero",
        categoria: "esposas-tobilleras-arnes",
        precio: 11000,
        imagenes: [
            "img/esposas-anchas-cuero.jpg",
            "img/esposas-anchas-cuero1.jpg"
        ],
        descripcion: "esposas anchas de cuero vegano , color negro con cadenas ",
        colores: ["Único"]
    },
    {
        id: 23,
        nombre: "Esposas gruesas con mosqueton y cadena de 50 cm",
        categoria: "esposas-tobilleras-arnes",
        precio: 18500,
        imagenes: [
            "img/esposas-cadena-larga.jpg",
            "img/esposas-cadena-larga1.jpg"
        ],
        descripcion: "Esposas gruesas con mosqueton y cadena de 50 cm. Ofrecen una sujeción a prueba de escape. Los puños se ajustan para un ajuste perfecto, 100% de cuero vacuno",
        colores: ["Único"]
    },
    {
        id: 24,
        nombre: "Esposas de cuero rojo c/ peluche",
        categoria: "esposas-tobilleras-arnes",
        precio: 12200,
        imagenes: [
            "img/esposas-rojas-peluche.jpg"
        ],
        descripcion: "Esposas de cuero vegano con cadena y mosquetón. Ajustable a cada muñeca, ya que trae varias opciones para adaptar el tamaño. Totalmente acolchonadas con peluche en su interior, Medidas:23 cm de Largo 5 cm de ancho aprox",
        colores: ["ROJO"]
    },
    // 9. MÁSCARAS Y ANTIFACES
    {
        id: 16,
        nombre: "Antifaz Ciego de cuero",
        categoria: "mascaras-antifaces",
        precio: 7200,
        imagenes: [
            "img/antifaz-ciego-cuero.jpg"
        ],
        descripcion: "Antifaz ciego con tachas de cuero. El mejor para juegos de rol y disfraces, con elasticos adaptables a la cabeza para una mejor comodidad y experiencia.",
        colores: ["Negro"]
    },
    // LENCERIA MASCULINA
    {
        id: 17,
        nombre: "Suspensor Zunga Triangulito",
        categoria: "lenceria-masculina",
        precio: 17700,
        imagenes: [
            "img/suspensor-zunga.jpg",
            "img/suspensor-zunga1.jpg",
            "img/suspensor-zunga2.jpg"
        ],
        descripcion: "Suspensor Tanga con copa Frontal Ergonómica, más Realce, Estético, Cuida tu Salud Genital. Elastico de 40mm en la cintura optimo para actividades deportivas y danza.",
        colores: ["Negro"]
    },
    // 10. JUEGOS SEXUALES
    {
        id: 7,
        nombre: "Ruleta sexual edicion amantes",
        categoria: "juegos-sexuales",
        precio: 14800,
        imagenes: [
            "img/ruleta-edicion-amantes1.jpg",
            "img/ruleta-edicion-amantes.jpg"
        ],
        descripcion: "24 desafios para un placer apasionante. turnense para girar la flecha y el numero determinara su desafio, afronten este apasionante reto y experimenten del placer y la intimidad juntos",
        colores: ["Único"]
    },
    {
        id: 8,
        nombre: "Dados Eróticos Zero Routine: Lugares Y Acciones",
        categoria: "juegos-sexuales",
        precio: 13200,
        imagenes: [
            "img/dados-zero-rutine.jpg",
            "img/dados-zero-rutine1.jpg"
        ],
        descripcion: "Dale sabor a tu vida amorosa con este juego de dados eróticos para adultos que incorpora 60 opciones de juegos previos eróticos para parejas aventureras, bellamente confeccionados para ser el regalo perfecto.¡Mejora y estimula tu relación tirando juntos los dados de 6 y 10 caras para generar hasta 60 juegos previos traviesos pero agradables para él o ella antes del sexo. Las características incluyen: Dos dados de juego Idioma:INGLES",
        colores: ["Único"]
    },
    {
        id: 9,
        nombre: "Dados Eróticos Zero Routine: 24 Posiciones",
        categoria: "juegos-sexuales",
        precio: 13300,
        imagenes: [
            "img/dados-zero-rutine-posiciones.jpg",
            "img/dados-zero-rutine-posiciones1.jpg"
        ],
        descripcion: "Dale sabor a tu vida amorosa con este juego de dados eróticos para parejas aventureras, bellamente confeccionados para ser el regalo perfecto. ¡Mejora y estimula tu relación tirando juntos los dados de 12 caras para generar hasta 24 posiciones traviesas para tener sexo",
        colores: ["Único"]
    },
    {
        id: 10,
        nombre: "Dados eroticos rojos:posicion y lugar",
        categoria: "juegos-sexuales",
        precio: 11800,
        imagenes: [
            "img/dados-zero-rutine-rojos.jpg",
            "img/dados-zero-rutine-rojos1.jpg",
            "img/dados-zero-rutine-rojos2.jpg"
        ],
        descripcion: "Dale sabor a tu vida amorosa con este juego de dados eróticos para parejas aventureras, incluye dos dados que indican posiciones y lugares de la casa donde realizarlas, vienen en una elegante bolsa de tela",
        colores: ["Único"]
    },
    {
        id: 11,
        nombre: "Dados eroticos azules:parte de cuerpo y accion",
        categoria: "juegos-sexuales",
        precio: 11800,
        imagenes: [
            "img/dados-zero-rutine-azules.jpg",
            "img/dados-zero-rutine-azules1.jpg",
            "img/dados-zero-rutine-azules2.jpg"
        ],
        descripcion: "Dale sabor a tu vida amorosa con este juego de dados eróticos para parejas aventureras, incluye dos dados que indican partes del cuerpo y acciones a realizar, vienen en una elegante bolsa de pana",
        colores: ["Único"]
    },
    {
        id: 12,
        nombre: "Jenga erotico: prendas para parejas",
        categoria: "juegos-sexuales",
        precio: 34800,
        imagenes: [
            "img/jenga-parejas.jpg",
            "img/jenga-parejas1.jpg",
            "img/jenga-parejas2.jpg"
        ],
        descripcion: "Esta torre de madera sólida y resistente es perfecta para desafiarse mutuamente, sacando prendas o cumpliendo divertidas consignas. Fomenta la complicidad y la confianza con cada jugada. Ideal para momentos íntimos y para disfrutar juntos con una propuesta diferente y entretenida.",
        colores: ["Único"]
    },
    // 11. SADO
    {
        id: 14,
        nombre: "latigo corto cuero vegano 45cm",
        categoria: "sado",
        precio: 14900,
        imagenes: [
            "img/latigo-tiras-cuero.jpg",
            "img/latigo-tiras-cuero1.jpg",
            "img/latigo-tiras-cuero2.jpg"
        ],
        descripcion: "Latigo corto de tiras de cuero negro vegano. largo total 45cm  ",
        colores: ["Único"]
    },
    {
        id: 15,
        nombre: "Fusta/Palmeta cuero 30 cm",
        categoria: "sado",
        precio: 14000,
        imagenes: [
            "img/fusta-palmeta.jpg",
            "img/fusta-palmeta1.jpg",
            "img/fusta-palmeta2.jpg"
        ],
        descripcion: "Fusta triangular corta de cuero negro vegano. largo total 30cm  ",
        colores: ["Único"]
    },
    // 12. LUBRICANTES
    {
        id: 35,
        nombre: "Gel Lubricante Sabor Chocolate 125ml",
        categoria: "saborizados",
        precio: 12500,
        imagenes: [
            "img/gel-chocolate-flynight.jpg",
            "img/gel-chocolate-flynight1.jpg",
            "img/gel-chocolate-flynight2.jpg"
        ],
        descripcion: "A base de agua (soluble en agua), comestible sabor chocolate y apto para uso oral, anal y vaginal.",
        colores: ["Chocolate"]
    },
    {
        id: 42,
        nombre: "Miss V Sin Tacc Sabor Chupaleta - 50ml",
        categoria: "saborizados",
        precio: 10500,
        imagenes: [
            "img/gel-missv-chupaleta.jpg",
            "img/gel-missv-chupaleta1.jpg"
        ],
        descripcion: "A base de agua (soluble en agua), comestible sabor chupaleta y apto para uso oral, anal y vaginal.",
        colores: ["Chupaleta"]
    },
    {
        id: 45,
        nombre: "Gel Sextual Saborizado",
        categoria: "saborizados",
        precio: 7500,
        imagenes: [
            "img/gel-sextual-chicle.jpg",
            "img/gel-sextual-rosas.jpg",
            "img/gel-sextual-frutilla.jpg"
        ],
        descripcion: "Sextual te acerca su línea de productos desarrollados para quienes deseen obtener nuevas sensaciones placenteras con la más alta calidad. Sextual es SEGURO debido a su compatibilidad con el pH (Coeficiente que indica el grado de acidez) de las mucosas anal y vaginal y debido a su alto poder de lubricación. Disminuye la posibilidad de dolor",
        colores: ["Frutilla", "Chicle", "Rosas"]
    },
    {
        id: 37,
        nombre: "Crema Lubricante Anal Calins Relajante",
        categoria: "cremas-anales",
        precio: 13600,
        imagenes: [
            "img/crema-anal-calins.jpg",
            "img/crema-anal-calins1.jpg"
        ],
        descripcion: "Poco a poco un poquito se convierte en mucho. Y sí, que querés que te diga, con este lubricante en crema nos excedimos. Manzanilla antiinflamatoria de maravilla. Malva emoliente y oh la lá otra vez antiinflamatoria!!! ¿Te das cuenta que con estos ingredientes nada puede salir mal? Sino que tiene todo, todo, todo para salir muy bien.",
        colores: ["Neutro"]
    },
    {
        id: 40,
        nombre: "Gel Dante Inferno Lubricante Fisting 500g",
        categoria: "cremas-anales",
        precio: 23500,
        imagenes: [
            "img/gel-fisting-dante.jpg",
            "img/gel-fisting-dante1.jpg"
        ],
        descripcion: "Su fórmula es soluble en agua, lo que facilita la limpieza y permite disfrutar sin preocupaciones. Aunque no es comestible ni hipoalergénico, su compatibilidad con látex lo convierte en una opción segura para quienes utilizan preservativos. Dante Al Infierno es perfecto para quienes desean explorar nuevas sensaciones y llevar su intimidad a otro nivel. Experimenta la libertad de movimiento y la suavidad que solo un lubricante de alta calidad.",
        colores: ["Neutro"]
    },
    {
        id: 50,
        nombre: "Crema Anal c/ Calendula Wild The Boys",
        categoria: "cremas-anales",
        precio: 27500,
        imagenes: [
            "img/crema-anal-calendula.jpg",
            "img/crema-anal-calendula1.jpg"
        ],
        descripcion: "¡Descubrí una experiencia anal más cómoda, suave y placentera! The Wild Boys Gel Íntimo Anal está especialmente formulado para relajar la zona sin perder sensibilidad, facilitando la exploración y permitiendo disfrutar cada momento con mayor confianza y bienestar. Su fórmula cremosa, enriquecida con caléndula, hidrata, suaviza y protege la piel, proporcionando una sensación calmante ideal tanto para principiantes como para quienes ya disfrutan de esta práctica.",
        colores: ["Neutro"]
    },
    {
        id: 48,
        nombre: "Gel Sextual Efecto frio 80ml",
        categoria: "efecto-frio",
        precio: 7800,
        imagenes: [
            "img/gel-sextual-frio.jpg"
        ],
        descripcion: "el lubricante íntimo con efecto frío (Ice) de la marca Sextual, línea Sens. Presentación en frasco transparente de 80 ml con tapa dispensadora flip-top. Fórmula de base acuosa, textura fluida y transparente. Ideal para uso personal o en pareja, aportando una sensación refrescante durante la intimidad. Envase compacto y práctico, fácil de transportar.",
        colores: ["Neutro"]
    },
    {
        id: 47,
        nombre: "Gel Sextal Efecto Calor 80ml",
        categoria: "efecto-calor",
        precio: 7800,
        imagenes: [
            "img/gel-sextive-calor.jpg"
        ],
        descripcion: "Gel lubricante de base acuosa Efecto Calor, hidrosoluble, no mancha, no deja residuos. Con mayor poder de lubricación de larga duración, para que en el juego anal disfrutes más placenteramente. ¡Explora nuevas fantasías! Luego del uso deja la zona humectada y sedosa ",
        colores: ["Neutro"]
    },
    {
        id: 38,
        nombre: "Gel Calins Orgasmico con L-Arginina",
        categoria: "orgasmicos",
        precio: 13600,
        imagenes: [
            "img/gel-calins-larginina1.jpg",
            "img/gel-calins-larginina.jpg"
        ],
        descripcion: "Sé la energía que deseas atraer. Viví el orgasmo que te merecés . Ok, te damos una ayudita con nuestro gel sedoso con l-arginina y ginseng. Guiño- guiño al placer.La l-arginina es un aminoácido reconocido por sus beneficios comprobados científicamente. El que más nos encanta es que logra que los vasos se abran más para mejorar el flujo sanguíneo inclusive cuando se aplica en la piel. (Nos tendrías que creer pero bue pare increíble te entendemos… googlealo y verás) A su vez a todo esto, se le agrega la magia del ginseng y uffff ¿cómo te lo digo? vigor, potencia, … ¿se entendió?",
        colores: ["Neutro"]
    },
    {
        id: 34,
        nombre: "Gel Retardante One More Time",
        categoria: "efecto-retardante",
        precio: 12400,
        imagenes: [
            "img/gel-onemoretime-retardante.jpg"
        ],
        descripcion: "Gel lubricante a base de agua con extractos de malva y matricaria. Diseñado para mitigar la hipersensibilidad y brindar mayor control en tus relaciones, protegiendo y humectando la zona íntima.,",
        colores: ["Neutro"]
    },
    {
        id: 41,
        nombre: "Gel Miss V Azul: Dura por mas tiempo",
        categoria: "efecto-retardante",
        precio: 11500,
        imagenes: [
            "img/gel-missv-azul.jpg",
            "img/gel-missv-azul1.jpg"
        ],
        descripcion: " Se trata de un producto formulado con ingredientes naturales, que es seguro y no agresivo, no es pegajoso y se absorbe rápidamente en la piel después de su aplicación. Beneficios: Retrasa la eyaculación. Actúa rápidamente. Mejora las relaciones sexuales. Ayuda a disfrutar más del sexo. Sin efectos secundarios. Elaborado con ingredientes naturales. Es hidrosoluble, compatible con el uso de preservativos.",
        colores: ["Neutro"]
    },
    {
        id: 39,
        nombre: "Aceite 2 en 1 Magic Dual Aromatizado",
        categoria: ["aceites", "masajes"],
        precio: 16000,
        imagenes: [
            "img/magicdual-caramelo-masajes.jpg",
            "img/magicdual-caramelo-masajes1.jpg"
        ],
        descripcion: "Magic Dual 2 en 1: el complemento ideal para transformar cada encuentro. Diseñado tanto para masajes corporales como para lubricación íntima, ofrece una textura suave, sedosa y de deslizamiento prolongado con un cálido aroma a caramelo. Brinda hidratación y comodidad sin interrupciones, desde el juego previo hasta el contacto íntimo.",
        colores: ["Caramelo", "Frutos rojos"]
    },
    {
        id: 43,
        nombre: "Aceite Para Masturbacion Con Colageno 50ml",
        categoria: "aceites",
        precio: 14100,
        imagenes: [
            "img/aceite-missv-masturbacion.jpg",
            "img/aceite-missv-masturbacion1.jpg"
        ],
        descripcion: "Aceite Lubricante intimo para masturbación con colágeno, humecta y protege la piel. Efecto Cálido. Beneficios: Colágeno que aporta una mayor humectación y protección de la piel. Efecto cálido. No posee sabor ni aroma.",
        colores: ["Neutro"]
    },
    {
        id: 49,
        nombre: "Aceite Body Oil Sextual Aromatizado 60ML",
        categoria: "aceites",
        precio: 7200,
        imagenes: [
            "img/aceite-sextual-aromatizado.jpg",
            "img/aceite-sextual-aromatizado1.jpg"
        ],
        descripcion: "Los aceites sexuales aromatizados y corporales están diseñados para masajes sensuales y juegos previos",
        colores: ["Neutro", "Cereza", "Vainilla"]
    },
    {
        id: 44,
        nombre: "Crema Sensual Masasage de Coco 200grs",
        categoria: "masajes",
        precio: 24400,
        imagenes: [
            "img/crema-sensualmasaje.jpg",
            "img/crema-sensualmasaje1.jpg"
        ],
        descripcion: "Crema para masajes Sensual massage Coconut con el aroma refrescante del Coco añade un toque tropical a los masajes sensuales. Irresistiblemente suave al tacto. Formulada especialmente para hacer masajes.",
        colores: ["Coco"]
    },
    // 13. BODY SPLASH
    {
        id: 36,
        nombre: "Body Splash Afrodisiaco Sexitive",
        categoria: "body-splash",
        precio: 14000,
        imagenes: [
            "img/bodysplash-afrodisiaco-sensitive.jpg",
            "img/bodysplash-afrodisiaco-sensitive1.jpg"
        ],
        descripcion: "Love Aphrodisiac envuelve tu piel con un aroma que se siente como una caricia cálida y sensual, ideal para quienes disfrutan de un perfume fresco, femenino y provocador.Notas de Salida: Lima brillante, bergamota chispeante, jugoso melón y grosellas negras que aportan un toque frutal irresistible. Notas de Corazón: Una mezcla exótica y deliciosa de coco, limón y mandarina, acompañada por nardos, lirio de los valles, cedro suave y un toque de durazno aterciopelado. Notas de Fondo: Vaina de vainilla cremosa, almizcle sensual y sándalo cálido que aportan profundidad y un final adictivo.",
        colores: ["leer descripcion"]
    },
    {
        id: 56,
        nombre: "Body Splash Afrodisiaco C/ Glitter Sexitive",
        categoria: "body-splash",
        precio: 14000,
        imagenes: [
            "img/bodysplash-glitter.jpg",
            "img/bodysplash-glitter1.jpg"
        ],
        descripcion: "Be Body Splash Con Feromonas Con Glitter! Contenido: 60 Ml. Irresistible como siempre. Irresistible como vos. Con pequeños destellos de luz que iluminan tu piel."
    },
    {
        id: 52,
        nombre: "Arnes De Piernas Regulable",
        categoria: "lenceria-femenina",
        precio: 3300,
        imagenes: [
            "img/arnes-pierna-regulable.jpeg",
            "img/arnes-pierna-regulable1.jpeg"
        ],
        descripcion: "Arnes elastico negro regulable, con argolla cromada para mayor suavidad; SOLICITA TU TALLE DEL MODELO POR WHATSAPP"
    },
    {
        id: 53,
        nombre: "Arnes De Pecho Regulable blanco",
        categoria: "lenceria-femenina",
        precio: 3300,
        imagenes: [
            "img/arnes-pecho-regulable.jpeg",
            "img/arnes-pecho-regulable1.jpeg",
            "img/arnes-pecho-regulable2.jpeg"
        ],
        descripcion: "Arnes elastico para pecho regulable con decoraciones y medalla colgante, cerrado con gancho tipo flor, la regulacion abarca de un talle 1 al 6; SOLICITA TU TALLE DEL MODELO POR WHATSAPP"
    },
    {
        id: 54,
        nombre: "Conjunto Bunny",
        categoria: "lenceria-femenina",
        precio: 3300,
        imagenes: [
            "img/conjunto-bunny.jpeg",
            "img/conjunto-bunny1.jpeg",
            "img/conjunto-bunny2.jpeg"
        ],
        descripcion: "Conjunto de encaje blanco incluye , corpiño sin taza con volado de encaje e hilo dental con medalla de playboy; SOLICITA TU TALLE DEL MODELO POR WHATSAPP"
    },
    {
        id: 55,
        nombre: "Tanga Abierta Mariposa",
        categoria: "lenceria-femenina",
        precio: 3300,
        imagenes: [
            "img/tanga-abierta-mariposa.jpeg",
            "img/tanga-abierta-mariposa1.jpeg",
            "img/tanga-abierta-mariposa2.jpeg"
        ],
        descripcion: "Tanga de encaje abierta y regulable de color negro , medalla c/ brillante en el frente y aro metalico corazon en la parte trasera, la regulacion abarca: (CHICA: TALLES 1,2,3) Y (GRANDE:TALLES 4,5,6) ; SOLICITA TU TALLE DEL MODELO POR WHATSAPP"
    }
];

let carrito = [];
let productoModalActual = null;
let indiceImagenModal = 0;
let colorSeleccionadoActual = null;

// Mensaje guía para la portada vacía
function mostrarMensajeGuia() {
    const contenedor = document.getElementById('grid-productos');
    contenedor.innerHTML = '<p class="mensaje-guia">Elegí una categoría arriba para explorar el catálogo.</p>';
}

// Renderizar productos en pantalla
function mostrarProductosEnPantalla(lista) {
    const contenedor = document.getElementById('grid-productos');
    contenedor.innerHTML = '';

    if (lista.length === 0) {
        contenedor.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #888;">No se encontraron productos coincidentes.</p>';
        return;
    }

    lista.forEach(prod => {
        const imgPrincipal = prod.imagenes ? prod.imagenes[0] : prod.imagen;
        contenedor.innerHTML += `
            <div class="tarjeta-producto">
                <img src="${imgPrincipal}" alt="${prod.nombre}" onclick="abrirModalDetalle(${prod.id})">
                <div class="info">
                    <h3 onclick="abrirModalDetalle(${prod.id})">${prod.nombre}</h3>
                    <p class="desc">${prod.descripcion}</p>
                    <div class="precio-tarjeta">
                        <span class="precio">$${prod.precio.toLocaleString('es-AR')}</span>
                        <span class="aclaracion-precio-tarjeta">(Contado)</span>
                    </div>
                    <div class="acciones-tarjeta">
                        <button class="btn-ver" onclick="abrirModalDetalle(${prod.id})">VER</button>
                        <button class="btn-agregar" onclick="agregarAlCarrito(${prod.id}, null, 1, this)">Agregar al Carrito</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// FUNCIONALIDAD DEL MODAL DETALLE
function abrirModalDetalle(id) {
    productoModalActual = productos.find(p => p.id === id);
    if (!productoModalActual) return;

    indiceImagenModal = 0;
    actualizarImagenModal();

    document.getElementById('modal-titulo').innerText = productoModalActual.nombre;
    document.getElementById('modal-precio').innerText = `$${productoModalActual.precio.toLocaleString('es-AR')}`;
    document.getElementById('modal-descripcion').innerText = productoModalActual.descripcion;
    document.getElementById('modal-cantidad-input').value = 1;

    // Colores
    const contenedorColores = document.getElementById('modal-lista-colores');
    contenedorColores.innerHTML = '';

    if (productoModalActual.colores && productoModalActual.colores.length > 0) {
        document.getElementById('modal-contenedor-colores').style.display = 'block';
        colorSeleccionadoActual = productoModalActual.colores[0];

        productoModalActual.colores.forEach((col, index) => {
            const btnColor = document.createElement('button');
            btnColor.className = `btn-color-opcion ${index === 0 ? 'seleccionado' : ''}`;
            btnColor.innerText = col;
            btnColor.onclick = () => seleccionarColor(btnColor, col);
            contenedorColores.appendChild(btnColor);
        });
    } else {
        document.getElementById('modal-contenedor-colores').style.display = 'none';
        colorSeleccionadoActual = null;
    }

    // Configurar Botón Añadir en Modal
    const btnAgregarModal = document.getElementById('modal-btn-agregar');
    btnAgregarModal.onclick = () => {
        const cant = parseInt(document.getElementById('modal-cantidad-input').value) || 1;
        agregarAlCarrito(productoModalActual.id, colorSeleccionadoActual, cant);
        cerrarModalDetalleDirecto();
    };

    document.getElementById('modal-producto-overlay').classList.add('activo');
}

function actualizarImagenModal() {
    const imgs = productoModalActual.imagenes || [productoModalActual.imagen];
    document.getElementById('modal-img-principal').src = imgs[indiceImagenModal];

    const btnIzq = document.querySelector('.flecha-izq');
    const btnDer = document.querySelector('.flecha-der');

    if (imgs.length <= 1) {
        btnIzq.style.display = 'none';
        btnDer.style.display = 'none';
    } else {
        btnIzq.style.display = 'flex';
        btnDer.style.display = 'flex';
    }
}

function cambiarImagenModal(direccion) {
    const imgs = productoModalActual.imagenes || [productoModalActual.imagen];
    indiceImagenModal += direccion;

    if (indiceImagenModal < 0) {
        indiceImagenModal = imgs.length - 1;
    } else if (indiceImagenModal >= imgs.length) {
        indiceImagenModal = 0;
    }

    actualizarImagenModal();
}

function cambiarCantidadModal(cambio) {
    const input = document.getElementById('modal-cantidad-input');
    let val = parseInt(input.value) || 1;
    val += cambio;
    if (val < 1) val = 1;
    input.value = val;
}

function seleccionarColor(elementoBtn, color) {
    document.querySelectorAll('.btn-color-opcion').forEach(btn => btn.classList.remove('seleccionado'));
    elementoBtn.classList.add('seleccionado');
    colorSeleccionadoActual = color;
}

function cerrarModalDetalle(e) {
    if (e.target.id === 'modal-producto-overlay') {
        document.getElementById('modal-producto-overlay').classList.remove('activo');
    }
}

function cerrarModalDetalleDirecto() {
    document.getElementById('modal-producto-overlay').classList.remove('activo');
}

// FILTROS
function filtrarPorTexto() {
    const textoBuscado = document.getElementById('input-buscar').value.toLowerCase();
    document.querySelectorAll('.btn-cat, .dropdown-contenido .btn-cat').forEach(btn => btn.classList.remove('activo'));

    // Ocultar banner de lencería al buscar texto libre
    const bannerLenceria = document.getElementById('banner-lenceria');
    if (bannerLenceria) bannerLenceria.classList.add('oculto');

    if (textoBuscado.trim() === '') {
        mostrarMensajeGuia();
        return;
    }

    const filtrados = productos.filter(prod => {
        const enNombre = prod.nombre.toLowerCase().includes(textoBuscado);
        const enDesc = prod.descripcion.toLowerCase().includes(textoBuscado);
        return enNombre || enDesc;
    });

    mostrarProductosEnPantalla(filtrados);
}

function filtrarCategoria(cat, elemento) {
    document.getElementById('input-buscar').value = '';
    document.querySelectorAll('.btn-cat, .dropdown-contenido .btn-cat').forEach(btn => btn.classList.remove('activo'));

    // Abrir/cerrar o esconder automáticamente el menú desplegable
    const dropdownLubricantes = document.querySelector('.dropdown-categoria');
    if (dropdownLubricantes) {
        if (elemento && elemento.classList.contains('btn-dropdown')) {
            dropdownLubricantes.classList.toggle('abierto');
        } else {
            dropdownLubricantes.classList.remove('abierto');
        }
    }
    
    // Control de visibilidad del banner de Lencería
    const bannerLenceria = document.getElementById('banner-lenceria');
    if (bannerLenceria) {
        if (cat === 'lenceria-femenina') {
            bannerLenceria.classList.remove('oculto');
        } else {
            bannerLenceria.classList.add('oculto');
        }
    }

    if (elemento) {
        elemento.classList.add('activo');
        const contenedorDropdown = elemento.closest('.dropdown-categoria');
        if (contenedorDropdown) {
            contenedorDropdown.querySelector('.btn-dropdown').classList.add('activo');
        }
    }

    const subcategoriasLubricantes = [
        'lubricantes', 'saborizados', 'cremas-anales', 
        'efecto-frio', 'efecto-calor', 'orgasmicos', 'efecto-retardante', 'aceites', 'masajes'
    ];

    let filtrados;
    if (cat === 'lubricantes') {
        filtrados = productos.filter(p => 
            Array.isArray(p.categoria)
                ? p.categoria.some(c => subcategoriasLubricantes.includes(c))
                : subcategoriasLubricantes.includes(p.categoria)
        );
    } else {
        filtrados = productos.filter(p => 
            Array.isArray(p.categoria)
                ? p.categoria.includes(cat)
                : p.categoria === cat
        );
    }

    mostrarProductosEnPantalla(filtrados);
}

// CARRITO
function agregarAlCarrito(id, colorElegido = null, cantidadSumar = 1, btnElemento = null) {
    const prod = productos.find(p => p.id === id);
    const colorFinal = colorElegido || (prod.colores ? prod.colores[0] : null);
    
    const existe = carrito.find(item => item.id === id && item.color === colorFinal);

    if (existe) {
        existe.cantidad += cantidadSumar;
    } else {
        carrito.push({ ...prod, cantidad: cantidadSumar, color: colorFinal });
    }

    actualizarCarritoUI();

    // Confirmación visual breve en el botón
    if (btnElemento) {
        const textoOriginal = btnElemento.innerText;
        btnElemento.innerText = '✓ ¡Agregado!';
        btnElemento.classList.add('agregado');
        setTimeout(() => {
            btnElemento.innerText = textoOriginal;
            btnElemento.classList.remove('agregado');
        }, 1000);
    }
}

function cambiarCantidad(id, color, cambio) {
    const item = carrito.find(p => p.id === id && p.color === color);
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        carrito = carrito.filter(p => !(p.id === id && p.color === color));
    }

    actualizarCarritoUI();
}

function actualizarCarritoUI() {
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    document.getElementById('cant-carrito').innerText = totalItems;

    const listaContenedor = document.getElementById('lista-carrito');
    listaContenedor.innerHTML = '';

    if (carrito.length === 0) {
        listaContenedor.innerHTML = '<p style="text-align: center; color: #888; margin-top: 20px;">El carrito está vacío.</p>';
        document.getElementById('monto-total').innerText = '$0';
        return;
    }

    let totalMonto = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        totalMonto += subtotal;

        const detalleColor = item.color ? ` <small style="color:#777;">(${item.color})</small>` : '';

        listaContenedor.innerHTML += `
            <div class="item-carrito">
                <div class="item-info">
                    <h4>${item.nombre}${detalleColor}</h4>
                    <p>$${subtotal.toLocaleString('es-AR')}</p>
                </div>
                <div class="item-controles">
                    <button class="btn-cantidad" onclick="cambiarCantidad(${item.id}, '${item.color}', -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button class="btn-cantidad" onclick="cambiarCantidad(${item.id}, '${item.color}', 1)">+</button>
                </div>
            </div>
        `;
    });

    document.getElementById('monto-total').innerText = `$${totalMonto.toLocaleString('es-AR')}`;
}

function toggleMenuCarrito() {
    document.getElementById('menu-carrito').classList.toggle('activo');
    document.getElementById('overlay-carrito').classList.toggle('activo');
}

// MODAL Y FORMULARIO DE ENVÍO SIMPLIFICADO
function abrirModalEnvio() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }
    toggleMenuCarrito();
    document.getElementById('modal-envio-overlay').classList.add('activo');
}

function cerrarModalEnvio(e) {
    if (e.target.id === 'modal-envio-overlay') {
        document.getElementById('modal-envio-overlay').classList.remove('activo');
    }
}

function cerrarModalEnvioDirecto() {
    document.getElementById('modal-envio-overlay').classList.remove('activo');
}

function seleccionarEntrega(btn) {
    document.querySelectorAll('#opciones-entrega .btn-opcion').forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');
    document.getElementById('envio-tipo-entrega').value = btn.dataset.valor;
    toggleSeccionDireccion();
}

function seleccionarPago(btn) {
    document.querySelectorAll('#opciones-pago .btn-opcion').forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');
    document.getElementById('envio-pago').value = btn.dataset.valor;
}

// Ocultar / Mostrar Dirección según la entrega
function toggleSeccionDireccion() {
    const tipoEntrega = document.getElementById('envio-tipo-entrega').value;
    const seccionDireccion = document.getElementById('seccion-direccion');
    const inputDireccion = document.getElementById('envio-direccion');

    if (tipoEntrega === 'Retiro en Local/Punto de Encuentro') {
        seccionDireccion.classList.add('oculto');
        inputDireccion.removeAttribute('required');
    } else {
        seccionDireccion.classList.remove('oculto');
        inputDireccion.setAttribute('required', 'true');
    }
}

// Mostrar / Ocultar campo de nota opcional
function toggleNotaEnvio() {
    const inputNota = document.getElementById('envio-observaciones');
    const btnNota = document.getElementById('btn-toggle-nota');
    const estaOculto = inputNota.classList.toggle('oculto');
    btnNota.innerText = estaOculto ? '+ Agregar horario o indicación (opcional)' : '− Ocultar indicación';
    if (!estaOculto) inputNota.focus();
}

// Procesar Formulario y Enviar Pedido a WhatsApp
function procesarEnvioWhatsApp(e) {
    e.preventDefault();

    const nombre = document.getElementById('envio-nombre').value.trim();
    const tipoEntrega = document.getElementById('envio-tipo-entrega').value;
    const medioPago = document.getElementById('envio-pago').value;
    const observaciones = document.getElementById('envio-observaciones').value.trim();

    let mensaje = `¡Hola! Quisiera realizar el siguiente pedido:\n\n`;
    mensaje += `🛒 *PRODUCTOS:*\n`;

    let total = 0;
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        const textoColor = item.color ? ` [Color: ${item.color}]` : '';
        mensaje += `• ${item.cantidad}x ${item.nombre}${textoColor} ($${subtotal.toLocaleString('es-AR')})\n`;
    });

    mensaje += `\n💰 *Total (Contado):* $${total.toLocaleString('es-AR')}\n\n`;
    mensaje += `📋 *DATOS DEL PEDIDO:*\n`;
    mensaje += `• *Cliente:* ${nombre}\n`;
    mensaje += `• *Entrega:* ${tipoEntrega}\n`;
    mensaje += `• *Medio de Pago:* ${medioPago}\n`;

    if (tipoEntrega === 'Envío a Domicilio') {
        const direccion = document.getElementById('envio-direccion').value.trim();
        mensaje += `• *Dirección:* ${direccion}\n`;
    }

    if (observaciones) {
        mensaje += `• *Notas:* ${observaciones}\n`;
    }

    mensaje += `\n_Solicito empaque 100% discreto._`;

    const numeroTelefono = "5493516199806";
    const url = `https://wa.me/${numeroTelefono}?text=${encodeURIComponent(mensaje)}`;

    cerrarModalEnvioDirecto();
    window.open(url, '_blank');
}

// Cerrar el menú desplegable si se toca afuera
document.addEventListener('click', (e) => {
    const dropdown = document.querySelector('.dropdown-categoria');
    if (dropdown && !dropdown.contains(e.target)) {
        dropdown.classList.remove('abierto');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    mostrarMensajeGuia();
    actualizarCarritoUI();
});
