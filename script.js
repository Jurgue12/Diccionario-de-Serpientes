/* ================================================================
   BASE DE DATOS DE SERPIENTES
   Cada objeto contiene todos los campos para tarjeta y modal.
   Editar libremente este arreglo para añadir o modificar especies.
   ================================================================ */
const SERPIENTES = [
  /* ---------------- VENENOSAS ---------------- */
  {
    id: "terciopelo",
    nombre: "Terciopelo",
    cientifico: "Bothrops asper",
    venenosa: true,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Bothrops_asper_170971120.jpg?width=800",
    descripcion: "La serpiente más peligrosa de Costa Rica, responsable de la mayoría de mordeduras graves. Es agresiva, abundante y muy bien camuflada en la hojarasca.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "1.2 – 2.5 m (hembras notablemente mayores que los machos).",
    habitat: "Tierras bajas húmedas del Caribe y Pacífico, bordes de bosque, plantaciones, cafetales y zonas rurales por debajo de los 1.300 m.",
    dieta: "Roedores, anfibios, lagartijas y aves; los juveniles atraen presas moviendo la cola.",
    comportamiento: "Nocturna y de emboscada. Puede ser nerviosa y defensiva; ataca con rapidez si se siente amenazada.",
    veneno: "Veneno hemotóxico y proteolítico muy potente: causa hemorragia, necrosis e hinchazón severa. Es la principal causa de envenenamiento ofídico del país.",
    encuentro: "No intente capturarla ni matarla. Aléjese despacio. Ante mordedura: inmovilice el miembro, no haga torniquetes ni cortes, y acuda de inmediato por el antídoto.",
    conservacion: "Preocupación menor; muy común y adaptable.",
    curiosidades: "Su nombre 'terciopelo' alude a la textura aterciopelada de su piel. Las hembras pueden parir hasta 60 crías vivas."
  },
  {
    id: "cascabel",
    nombre: "Cascabel",
    cientifico: "Crotalus simus",
    venenosa: true,
    regiones: ["Pacífico", "Montañas"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Yucatan_Neotropical_Rattlesnake_045.jpg?width=800",
    descripcion: "La única serpiente de cascabel de Costa Rica, propia de la zona norte y del Pacífico seco. Advierte con el sonajero de su cola antes de atacar.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "1.0 – 1.8 m.",
    habitat: "Bosque seco tropical de Guanacaste y el Pacífico norte; sabanas, matorrales y áreas abiertas.",
    dieta: "Principalmente roedores y otros pequeños mamíferos.",
    comportamiento: "Terrestre y mayormente nocturna. Hace vibrar su cascabel como advertencia antes de morder.",
    veneno: "Veneno neurotóxico (con neurotoxina tipo crotoxina) que afecta el sistema nervioso y muscular; puede causar parálisis. Muy peligroso.",
    encuentro: "Si escucha el cascabel, deténgase y retroceda lentamente. No se acerque. Ante mordedura, busque atención médica urgente.",
    conservacion: "Preocupación menor, aunque localmente afectada por pérdida de hábitat.",
    curiosidades: "El cascabel está formado por anillos de queratina que se suman con cada muda; no indica la edad exacta."
  },
  {
    id: "matabuey",
    nombre: "Matabuey (Bushmaster)",
    cientifico: "Lachesis stenophrys",
    venenosa: true,
    regiones: ["Caribe", "Montañas"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Lachesis_stenophrys_%283%29.jpg?width=800",
    descripcion: "La serpiente venenosa más larga de América y la víbora más grande del continente. Habita bosques húmedos primarios poco perturbados.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "2.0 – 3.5 m, llegando a más de 3 metros.",
    habitat: "Bosques húmedos primarios del Caribe y estribaciones montañosas; necesita selvas bien conservadas.",
    dieta: "Pequeños mamíferos, especialmente roedores grandes.",
    comportamiento: "Nocturna, terrestre y solitaria. Suele ser tranquila pero su mordedura inyecta enormes cantidades de veneno.",
    veneno: "Veneno hemotóxico de gran volumen; aunque menos tóxico gota a gota que otras especies, la cantidad inyectada lo hace extremadamente peligroso.",
    encuentro: "Rara de ver. No la moleste. Ante mordedura, traslado inmediato a hospital con antídoto polivalente.",
    conservacion: "Vulnerable por la destrucción del bosque primario.",
    curiosidades: "Es la única víbora de América que pone huevos (ovípara) en lugar de parir crías vivas; la hembra custodia el nido."
  },
  {
    id: "bocaraca",
    nombre: "Bocaracá",
    cientifico: "Bothriechis schlegelii",
    venenosa: true,
    regiones: ["Caribe", "Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Bothriechis_schlegelii_from_Antioquia_department%2C_Colombia%2C_in_life.jpg?width=800",
    descripcion: "La famosa víbora de palma de pestañas, con escamas modificadas sobre los ojos. Arborícola y de colores muy variables, incluido un llamativo amarillo.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "55 – 80 cm.",
    habitat: "Bosques húmedos del Caribe y Pacífico; vegetación, arbustos y palmas, a menudo cerca de agua.",
    dieta: "Ranas, lagartijas, aves pequeñas y roedores.",
    comportamiento: "Arborícola y nocturna; espera inmóvil entre la vegetación. Puede estar a la altura del rostro de una persona.",
    veneno: "Veneno hemotóxico; la mordedura causa dolor, hinchazón y necrosis local. Rara vez mortal pero requiere atención.",
    encuentro: "Tenga cuidado al manipular plantas y palmas en zonas húmedas. No la toque. Ante mordedura, atención médica.",
    conservacion: "Preocupación menor.",
    curiosidades: "Las 'pestañas' son escamas superciliares puntiagudas; existen morfos de color amarillo dorado conocidos como 'oropel de pestañas'."
  },
  {
    id: "oropel",
    nombre: "Oropel",
    cientifico: "Bothriechis lateralis",
    venenosa: true,
    regiones: ["Montañas", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Bothriechis_lateralis.jpg?width=800",
    descripcion: "Víbora arborícola verde esmeralda de las montañas, endémica de Costa Rica y Panamá. Elegante y críptica entre el follaje.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "60 cm – 1 m.",
    habitat: "Bosques nubosos y premontanos de las cordilleras, entre 850 y 2.000 m.",
    dieta: "Lagartijas, ranas, aves y pequeños mamíferos.",
    comportamiento: "Arborícola, nocturna y de emboscada; permanece enrollada entre ramas.",
    veneno: "Veneno hemotóxico; mordeduras dolorosas con hinchazón. Poco frecuente por su hábitat aislado.",
    encuentro: "Observe sin tocar. En senderos de montaña revise vegetación a la altura de manos y cara.",
    conservacion: "Preocupación menor, pero dependiente del bosque nuboso.",
    curiosidades: "Los juveniles tienen colores distintos a los adultos y usan la punta de la cola como señuelo para atraer presas."
  },
  {
    id: "tamaga",
    nombre: "Tamagá",
    cientifico: "Porthidium nasutum",
    venenosa: true,
    regiones: ["Caribe", "Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Porthidium_nasutum_%28La_Selva_Biological_Station%29_2.jpg?width=800",
    descripcion: "Pequeña víbora terrestre de hocico levantado y respingado. Se camufla perfectamente en la hojarasca del bosque húmedo.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "35 – 65 cm.",
    habitat: "Suelo de bosques húmedos del Caribe y Pacífico sur, entre la hojarasca.",
    dieta: "Pequeños roedores, ranas y lagartijas.",
    comportamiento: "Terrestre, nocturna y de emboscada; muy quieta y difícil de ver.",
    veneno: "Veneno hemotóxico; produce dolor e hinchazón locales. Mordeduras dolorosas pero rara vez fatales.",
    encuentro: "Mire dónde pisa en el bosque. No remueva hojarasca con las manos. Atención médica ante mordedura.",
    conservacion: "Preocupación menor.",
    curiosidades: "Su hocico respingado, en forma de pequeño cuerno carnoso, le da el aspecto característico que la identifica."
  },
  {
    id: "patoca",
    nombre: "Patoca (Víbora Saltarina)",
    cientifico: "Porthidium ophryomegas",
    venenosa: true,
    regiones: ["Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Porthidium_ophryomegas.jpg?width=800",
    descripcion: "Víbora terrestre del Pacífico seco conocida por la rapidez y energía de sus ataques, que parecen pequeños saltos.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "50 – 80 cm.",
    habitat: "Bosque seco y zonas semiáridas de Guanacaste y el Pacífico norte.",
    dieta: "Roedores, anfibios y lagartijas.",
    comportamiento: "Terrestre y nocturna; defensiva, con ataques rápidos y vigorosos.",
    veneno: "Veneno hemotóxico que causa dolor, edema y daño local.",
    encuentro: "En zonas secas, use calzado cerrado y linterna de noche. No la provoque.",
    conservacion: "Preocupación menor.",
    curiosidades: "El nombre 'saltarina' viene de la fuerza con que proyecta el cuerpo al atacar, dando la impresión de saltar."
  },
  {
    id: "toboba-altura",
    nombre: "Toboba de Altura",
    cientifico: "Bothriechis nigroviridis",
    venenosa: true,
    regiones: ["Montañas"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Bothriechis_nigroviridis_351398117.jpg?width=800",
    descripcion: "Víbora arborícola de tierras altas, verde con manchas negras. Habita los bosques nubosos fríos de las cordilleras.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "50 – 70 cm.",
    habitat: "Bosques nubosos y de altura entre 1.500 y 3.000 m en las cordilleras Central y de Talamanca.",
    dieta: "Lagartijas, ranas y pequeños mamíferos.",
    comportamiento: "Arborícola y nocturna; tolera temperaturas frías de la montaña.",
    veneno: "Veneno hemotóxico; mordeduras dolorosas. Poco frecuente por lo remoto de su hábitat.",
    encuentro: "Rara. Observe sin tocar en senderos de altura. Atención médica si muerde.",
    conservacion: "Preocupación menor, dependiente del bosque de altura.",
    curiosidades: "Es una de las víboras que vive a mayor altitud en Costa Rica, soportando ambientes fríos y húmedos."
  },
  {
    id: "coral-centroamericana",
    nombre: "Coral Centroamericana",
    cientifico: "Micrurus nigrocinctus",
    venenosa: true,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Coralillo_%28Micrurus_nigrocinctus%29_%286955307478%29.jpg?width=800",
    descripcion: "La coral verdadera más común del país, con anillos rojos, negros y amarillos. De veneno potente pero comportamiento esquivo.",
    familia: "Elapidae",
    orden: "Squamata",
    tamano: "50 – 90 cm.",
    habitat: "Amplia distribución en tierras bajas y medias de ambas vertientes; suelo del bosque y zonas con hojarasca.",
    dieta: "Otras serpientes, anfisbenas y lagartijas alargadas.",
    comportamiento: "Terrestre, mayormente nocturna y reservada; tiende a esconder la cabeza y huir.",
    veneno: "Veneno neurotóxico potente que afecta el sistema nervioso; puede causar parálisis respiratoria. Requiere antídoto específico.",
    encuentro: "Nunca la manipule. Recuerde 'rojo con amarillo, mata al compañero'. Ante mordedura, atención urgente.",
    conservacion: "Preocupación menor.",
    curiosidades: "Sus colores de advertencia (aposematismo) son imitados por varias serpientes inofensivas conocidas como falsas corales."
  },
  {
    id: "coral-allen",
    nombre: "Coral de Allen",
    cientifico: "Micrurus alleni",
    venenosa: true,
    regiones: ["Caribe", "Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Allen%27s_Coral_Snake_%28Micrurus_alleni%29_on_the_trail_%2824243624333%29_%28cropped%29.jpg?width=800",
    descripcion: "Coral verdadera de tierras bajas húmedas, con anillos vivos rojos y negros. De hábitos discretos y subterráneos.",
    familia: "Elapidae",
    orden: "Squamata",
    tamano: "60 cm – 1 m.",
    habitat: "Bosques húmedos del Caribe y Pacífico sur, cerca de cuerpos de agua.",
    dieta: "Serpientes pequeñas, peces y anguilas, anfibios alargados.",
    comportamiento: "Semifosorial y semiacuática; nocturna y esquiva.",
    veneno: "Veneno neurotóxico potente; mordeduras peligrosas que requieren antídoto.",
    encuentro: "No la toque ni intente identificarla en mano. Atención médica inmediata ante mordedura.",
    conservacion: "Preocupación menor.",
    curiosidades: "A diferencia de otras corales, se alimenta también de peces y anguilas, reflejando sus hábitos acuáticos."
  },
  {
    id: "coral-mosquito",
    nombre: "Coral del Mosquito",
    cientifico: "Micrurus mosquitensis",
    venenosa: true,
    regiones: ["Caribe"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Micrurus_mosquitensis_150548671.jpg?width=800",
    descripcion: "Coral verdadera de la vertiente del Caribe, llamada así por la región de la Mosquitia. Colorida y de veneno neurotóxico.",
    familia: "Elapidae",
    orden: "Squamata",
    tamano: "60 – 90 cm.",
    habitat: "Bosques húmedos de la vertiente caribeña, en hojarasca y suelo blando.",
    dieta: "Otras serpientes pequeñas y reptiles alargados.",
    comportamiento: "Terrestre y nocturna; reservada, esconde la cabeza bajo el cuerpo cuando se siente amenazada.",
    veneno: "Veneno neurotóxico potente; peligroso para el ser humano. Requiere antídoto.",
    encuentro: "Nunca la manipule aunque parezca inofensiva. Atención médica urgente ante mordedura.",
    conservacion: "Preocupación menor.",
    curiosidades: "Su nombre hace referencia a la Costa de Mosquitos del Caribe centroamericano, no al insecto."
  },
  {
    id: "serpiente-mar",
    nombre: "Serpiente de Mar",
    cientifico: "Hydrophis platurus",
    venenosa: true,
    regiones: ["Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Pelamis_platura%2C_Costa_Rica.jpg?width=800",
    descripcion: "La única serpiente marina de Costa Rica, de dorso negro y vientre amarillo. Vive su vida entera en el océano Pacífico.",
    familia: "Elapidae",
    orden: "Squamata",
    tamano: "60 cm – 1 m.",
    habitat: "Aguas del océano Pacífico; pelágica, a la deriva en corrientes y manchas de mar.",
    dieta: "Peces pequeños que captura emboscándolos en la superficie.",
    comportamiento: "Totalmente acuática; nada con la cola aplanada en forma de remo. Indefensa en tierra.",
    veneno: "Veneno neurotóxico muy potente, pero es poco agresiva y las mordeduras a humanos son raras.",
    encuentro: "Si la encuentra varada en la playa, no la toque. Avise a las autoridades. Ante mordedura, atención urgente.",
    conservacion: "Preocupación menor; ampliamente distribuida en el Indo-Pacífico.",
    curiosidades: "Es la serpiente con la distribución más amplia del mundo y la única plenamente pelágica; nunca necesita tocar tierra."
  },
  {
    id: "cantil",
    nombre: "Cantil",
    cientifico: "Agkistrodon bilineatus",
    venenosa: true,
    regiones: ["Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Agkistrodon_bilineatus_2.jpg?width=800",
    descripcion: "Víbora robusta del Pacífico seco con líneas claras en la cabeza. Se asocia a zonas húmedas dentro del bosque seco.",
    familia: "Viperidae",
    orden: "Squamata",
    tamano: "60 cm – 1.2 m.",
    habitat: "Bosque seco del Pacífico norte, cerca de ríos, esteros y humedales de Guanacaste.",
    dieta: "Anfibios, peces, roedores y lagartijas.",
    comportamiento: "Terrestre y semiacuática, nocturna; defensiva, vibra la cola cuando se siente amenazada.",
    veneno: "Veneno hemotóxico potente que causa dolor, hinchazón y daño en tejidos.",
    encuentro: "Cuidado cerca de humedales del Pacífico seco. No la moleste. Atención médica ante mordedura.",
    conservacion: "Casi amenazada en parte de su rango por pérdida de hábitat.",
    curiosidades: "Posee dos líneas blancas o amarillas a los lados de la cabeza que dan origen al epíteto 'bilineatus'."
  },

  /* ---------------- NO VENENOSAS ---------------- */
  {
    id: "boa",
    nombre: "Boa Constrictor",
    cientifico: "Boa constrictor",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central", "Montañas"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Boa_constrictor_imperator%2C_Costa_Rica.jpg?width=800",
    descripcion: "La serpiente más grande y conocida del país. No es venenosa: mata a sus presas por constricción y es clave en el control de plagas.",
    familia: "Boidae",
    orden: "Squamata",
    tamano: "1.5 – 3 m, ocasionalmente más.",
    habitat: "Muy adaptable: bosques secos y húmedos, sabanas, zonas agrícolas y periferias urbanas en todo el país.",
    dieta: "Roedores, aves, lagartijas y mamíferos medianos; importante controladora de ratas.",
    comportamiento: "Terrestre y arborícola, mayormente nocturna; tranquila, mata por constricción sin veneno.",
    veneno: "Inofensiva para humanos. No posee veneno; su mordedura defensiva solo causa heridas superficiales.",
    encuentro: "No la mate: es benéfica. Si está en una vivienda, contacte a un manejador de fauna para reubicarla.",
    conservacion: "Preocupación menor, aunque presionada por el tráfico de mascotas.",
    curiosidades: "Es vivípara: pare crías vivas ya formadas. Su nombre científico y común coinciden, caso poco habitual."
  },
  {
    id: "boa-arboricola",
    nombre: "Boa Arborícola",
    cientifico: "Corallus annulatus",
    venenosa: false,
    regiones: ["Caribe"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Corallus_annulatus.JPG?width=800",
    descripcion: "Boa nocturna de los árboles, anillada y de grandes ojos. Pasa la vida entre el dosel del bosque húmedo caribeño.",
    familia: "Boidae",
    orden: "Squamata",
    tamano: "1 – 1.5 m.",
    habitat: "Bosques húmedos de tierras bajas del Caribe; estrictamente arborícola.",
    dieta: "Murciélagos, aves y pequeños mamíferos que captura en las ramas.",
    comportamiento: "Arborícola y nocturna; de día permanece enrollada en ramas. Mata por constricción.",
    veneno: "Inofensiva para humanos; no es venenosa.",
    encuentro: "No la moleste. Si aparece cerca de viviendas rurales, contacte a fauna silvestre.",
    conservacion: "Preocupación menor, dependiente del bosque maduro.",
    curiosidades: "Posee fosetas labiales sensibles al calor que le permiten detectar presas de sangre caliente en total oscuridad."
  },
  {
    id: "falsa-coral",
    nombre: "Falsa Coral",
    cientifico: "Lampropeltis triangulum",
    venenosa: false,
    regiones: ["Valle Central", "Montañas", "Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Red_milk_snake.JPG?width=800",
    descripcion: "Imita los colores de las corales verdaderas para protegerse, pero es totalmente inofensiva. Conocida como serpiente rey.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "60 cm – 1.2 m.",
    habitat: "Bosques, zonas montañosas y áreas agrícolas del Valle Central y otras regiones.",
    dieta: "Roedores, lagartijas, huevos y otras serpientes, incluso venenosas.",
    comportamiento: "Terrestre, nocturna y dócil; mata por constricción.",
    veneno: "Inofensiva para humanos; carece de veneno.",
    encuentro: "No la confunda con una coral verdadera ni la mate. Si hay duda, no la toque y aléjese.",
    conservacion: "Preocupación menor.",
    curiosidades: "Su mimetismo (mimetismo batesiano) engaña a los depredadores haciéndoles creer que es una coral peligrosa."
  },
  {
    id: "ratonera",
    nombre: "Ratonera (Tigra)",
    cientifico: "Spilotes pullatus",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Spilotes_pullatus_por_Luan_Alves_Chaves_24.jpg?width=800",
    descripcion: "Serpiente grande, ágil y de patrón negro y amarillo. Excelente controladora de roedores y muy buena trepadora.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "1.5 – 2.7 m.",
    habitat: "Bosques, plantaciones y zonas rurales de tierras bajas y medias en ambas vertientes.",
    dieta: "Roedores, aves y huevos; cazadora muy eficaz de ratas.",
    comportamiento: "Diurna, arborícola y veloz. Si se siente amenazada infla el cuello y abre la boca, pero no es venenosa.",
    veneno: "Inofensiva para humanos; no posee veneno.",
    encuentro: "Es beneficiosa: déjela seguir su camino. No la mate por su tamaño o despliegue defensivo.",
    conservacion: "Preocupación menor.",
    curiosidades: "Su despliegue defensivo, inflando la garganta y mostrando la boca, es puro alarde; carece de cualquier toxicidad."
  },
  {
    id: "culebra-verde",
    nombre: "Culebra Verde",
    cientifico: "Leptophis ahaetulla",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Leptophis_ahaetulla.jpg?width=800",
    descripcion: "Esbelta serpiente verde brillante de los árboles, conocida como 'lora'. Diurna, rápida y de grandes ojos.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "1 – 1.7 m.",
    habitat: "Vegetación de bosques húmedos, bordes y jardines en gran parte del país.",
    dieta: "Ranas, lagartijas y aves pequeñas.",
    comportamiento: "Diurna y arborícola; muy ágil. Si la acorralan abre la boca de forma amenazante.",
    veneno: "Inofensiva para el ser humano; es opistoglifa (colmillos traseros) pero su saliva no representa riesgo serio.",
    encuentro: "Observe y deje pasar. No es peligrosa; evite manipularla para no estresarla.",
    conservacion: "Preocupación menor.",
    curiosidades: "Cuando se siente amenazada abre ampliamente la boca mostrando el interior oscuro como advertencia visual."
  },
  {
    id: "culebra-lora",
    nombre: "Culebra Lora",
    cientifico: "Leptophis mexicanus",
    venenosa: false,
    regiones: ["Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Leptophis_mexicanus.jpg?width=800",
    descripcion: "Pariente esbelta de la culebra verde, con tonos bronce y verdes y una línea oscura tras el ojo. Diurna y arborícola.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "80 cm – 1.3 m.",
    habitat: "Bosque seco y húmedo, matorrales y áreas abiertas del Pacífico y Valle Central.",
    dieta: "Ranas y lagartijas, principalmente.",
    comportamiento: "Diurna, arborícola y rápida; nerviosa pero inofensiva.",
    veneno: "Inofensiva para humanos; opistoglifa sin relevancia médica.",
    encuentro: "No representa peligro. Déjela seguir su camino entre la vegetación.",
    conservacion: "Preocupación menor.",
    curiosidades: "Una franja oscura que cruza el ojo le da un aspecto de 'antifaz' característico del género Leptophis."
  },
  {
    id: "bejuquilla",
    nombre: "Bejuquilla Verde",
    cientifico: "Oxybelis fulgidus",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Oxybelis_fulgidus_%28Yasuni%29.jpg?width=800",
    descripcion: "Serpiente extremadamente delgada y alargada que imita una liana o bejuco. Cabeza puntiaguda y cuerpo verde vivo.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "1.5 – 2 m, pero finísima.",
    habitat: "Arbustos y árboles de bosques y jardines en gran parte del país.",
    dieta: "Lagartijas, ranas y aves pequeñas.",
    comportamiento: "Diurna y arborícola; se mueve lento y se mimetiza como una rama meciéndose al viento.",
    veneno: "Inofensiva para humanos; opistoglifa, sin importancia médica.",
    encuentro: "Totalmente inofensiva. Obsérvela: es un prodigio de camuflaje.",
    conservacion: "Preocupación menor.",
    curiosidades: "Su delgadez extrema y movimiento ondulante imitan a una liana, engañando tanto a presas como a depredadores."
  },
  {
    id: "culebra-ciega",
    nombre: "Culebra Ciega",
    cientifico: "Typhlops microstomus",
    venenosa: false,
    regiones: ["Valle Central", "Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Typhlops_reticulatus.jpg?width=800",
    descripcion: "Diminuta serpiente subterránea parecida a una lombriz, con ojos vestigiales bajo la piel. Pasa casi toda su vida bajo tierra.",
    familia: "Typhlopidae",
    orden: "Squamata",
    tamano: "10 – 25 cm.",
    habitat: "Suelos sueltos, jardines, hojarasca y bajo piedras o troncos.",
    dieta: "Hormigas, termitas, sus larvas y huevos.",
    comportamiento: "Fosorial (subterránea), inofensiva; rara vez sale a la superficie.",
    veneno: "Completamente inofensiva; no posee veneno ni puede morder de forma efectiva.",
    encuentro: "Sin ningún peligro. Si la encuentra al remover tierra, devuélvala al suelo.",
    conservacion: "Datos insuficientes en muchas poblaciones por sus hábitos ocultos.",
    curiosidades: "A menudo se confunde con una lombriz; sus ojos quedaron reducidos a puntos por la vida subterránea. Fotografía: observación de Amerotyphlops microstomus (iNaturalist)."
  },
  {
    id: "zopilota",
    nombre: "Zopilota",
    cientifico: "Drymarchon melanurus",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Drymarchon_melanurus_Tropicario.JPG?width=800",
    descripcion: "Serpiente grande y robusta de cola oscura, diurna y veloz. Depredadora versátil que incluso come otras serpientes.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "1.5 – 2.5 m.",
    habitat: "Amplia variedad de ambientes: bosques, sabanas, humedales y áreas agrícolas.",
    dieta: "Roedores, aves, ranas, lagartijas y otras serpientes (incluidas venenosas).",
    comportamiento: "Diurna, terrestre y muy activa; nerviosa pero inofensiva, puede vibrar la cola.",
    veneno: "Inofensiva para humanos; no es venenosa.",
    encuentro: "Beneficiosa por controlar roedores y víboras. No la mate; déjela seguir.",
    conservacion: "Preocupación menor.",
    curiosidades: "Su resistencia parcial al veneno le permite cazar y comer víboras como el terciopelo."
  },
  {
    id: "falsa-coralillo",
    nombre: "Falsa Coralillo",
    cientifico: "Erythrolamprus mimus",
    venenosa: false,
    regiones: ["Caribe", "Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Erythrolamprus_mimus_mimus_28915976.jpg?width=800",
    descripcion: "Otra imitadora de las corales, con anillos rojos y negros. Inofensiva pese a su apariencia de advertencia.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "50 – 80 cm.",
    habitat: "Suelo de bosques húmedos del Caribe y Pacífico sur.",
    dieta: "Ranas, lagartijas y otras serpientes pequeñas.",
    comportamiento: "Terrestre y diurna-crepuscular; dócil, confía en su mimetismo.",
    veneno: "Prácticamente inofensiva para el ser humano; opistoglifa sin relevancia médica.",
    encuentro: "Ante la duda con cualquier serpiente anillada, no la toque. Aléjese sin matarla.",
    conservacion: "Preocupación menor.",
    curiosidades: "El epíteto 'mimus' significa 'imitador', en referencia a su parecido con las corales verdaderas."
  },
  {
    id: "culebra-listada",
    nombre: "Culebra Listada",
    cientifico: "Drymobius margaritiferus",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Drymobius_margaritiferus_%28Costa_Rica%29.jpg?width=800",
    descripcion: "Culebra diurna de aspecto moteado y brillante, cada escama con un punto claro que recuerda perlas. Ágil cazadora de ranas.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "70 cm – 1.2 m.",
    habitat: "Bordes de bosque, jardines y zonas húmedas cercanas a agua.",
    dieta: "Principalmente ranas y sapos, también lagartijas.",
    comportamiento: "Diurna, terrestre y rápida; nerviosa pero inofensiva.",
    veneno: "Inofensiva para humanos; no representa riesgo.",
    encuentro: "Sin peligro. Es común verla cazando ranas cerca de jardines.",
    conservacion: "Preocupación menor.",
    curiosidades: "El nombre 'margaritiferus' significa 'portadora de perlas', por los puntos claros en cada escama."
  },
  {
    id: "culebra-gato",
    nombre: "Culebra Gato",
    cientifico: "Leptodeira septentrionalis",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Northern_Cat_Eye_Snake_2014_taken_at_Golfo_Dulce_Retreat.jpg?width=800",
    descripcion: "Serpiente nocturna de ojos con pupila vertical, como un gato. De patrón manchado y temperamento tranquilo.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "50 – 90 cm.",
    habitat: "Cerca de cuerpos de agua, charcas y vegetación húmeda donde abundan las ranas.",
    dieta: "Ranas y sus huevos, además de lagartijas.",
    comportamiento: "Nocturna, semiarborícola y dócil. Sus pupilas verticales le dan visión nocturna.",
    veneno: "Inofensiva para humanos; opistoglifa sin relevancia médica.",
    encuentro: "Sin peligro. Frecuente en jardines con estanques durante la noche.",
    conservacion: "Preocupación menor.",
    curiosidades: "Es experta en localizar nidos de huevos de rana, que devora aprovechando la época reproductiva."
  },
  {
    id: "cola-roja",
    nombre: "Cola Roja (Zopilota Negra)",
    cientifico: "Clelia clelia",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Mussurana2.jpg?width=800",
    descripcion: "Serpiente grande que de adulta es negra azulada; de joven es roja con cabeza clara. Famosa por comer otras serpientes, incluso venenosas.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "1.5 – 2.4 m.",
    habitat: "Bosques húmedos y áreas abiertas en gran parte del país.",
    dieta: "Otras serpientes (incluidas víboras), lagartijas y pequeños mamíferos.",
    comportamiento: "Terrestre y mayormente nocturna; tranquila. Resistente al veneno de las víboras que devora.",
    veneno: "Inofensiva para humanos; opistoglifa sin relevancia médica.",
    encuentro: "Muy beneficiosa: controla poblaciones de víboras. No la mate.",
    conservacion: "Preocupación menor.",
    curiosidades: "Los juveniles cambian drásticamente de color al crecer: del rojo brillante con collar pálido al negro iridiscente adulto."
  },
  {
    id: "culebra-tierra",
    nombre: "Culebra de Tierra",
    cientifico: "Geophis godmani",
    venenosa: false,
    regiones: ["Montañas", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Geophis_godmani.jpg?width=800",
    descripcion: "Pequeña serpiente terrestre de las tierras altas costarricenses. Discreta, habita bajo la hojarasca y troncos en bosques montanos.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "20 – 45 cm.",
    habitat: "Suelo y hojarasca de bosques montanos y nubosos; bajo piedras y troncos.",
    dieta: "Lombrices, babosas y otros invertebrados de suelo.",
    comportamiento: "Semifosorial, discreta y lenta; inofensiva.",
    veneno: "Completamente inofensiva; no posee veneno.",
    encuentro: "Sin peligro alguno. Si la encuentra al jardinear, devuélvala a la hojarasca.",
    conservacion: "Varía según la especie; algunas con datos insuficientes.",
    curiosidades: "El género Geophis ('serpiente de tierra') agrupa muchas especies crípticas, varias aún poco estudiadas."
  },
  {
    id: "culebra-semiacuatica",
    nombre: "Culebra Semiacuática",
    cientifico: "Thamnophis proximus",
    venenosa: false,
    regiones: ["Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Thamnophis_proximus_194832279.jpg?width=800",
    descripcion: "Serpiente esbelta de rayas longitudinales, asociada al agua. Nada con soltura y caza ranas y peces en las orillas.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "60 cm – 1 m.",
    habitat: "Riberas de ríos, lagunas y humedales; siempre cerca del agua.",
    dieta: "Ranas, renacuajos y peces pequeños.",
    comportamiento: "Diurna, semiacuática y ágil; nerviosa pero inofensiva, huye al agua si se asusta.",
    veneno: "Inofensiva para humanos; no representa riesgo médico.",
    encuentro: "Sin peligro. Frecuente cerca de cuerpos de agua dulce.",
    conservacion: "Preocupación menor.",
    curiosidades: "Sus tres rayas longitudinales pálidas sobre fondo oscuro le dan el aspecto de 'serpiente jarretera' rayada."
  },
  {
    id: "bejuquilla-ciega",
    nombre: "Bejuquilla Ciega",
    cientifico: "Imantodes cenchoa",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Imantodes_cenchoa_%28La_Selva%29.jpg?width=800",
    descripcion: "Serpiente extremadamente delgada y flexible, de cuerpo casi filiforme y cabeza grande en proporción. Muy común en bosques húmedos y a menudo confundida con una liana viva.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "1 – 1.5 m, pero de cuerpo muy fino.",
    habitat: "Bosques húmedos de tierras bajas en ambas vertientes; estrictamente arborícola.",
    dieta: "Lagartijas, ranas y huevos de aves.",
    comportamiento: "Nocturna y arborícola; se mueve lentamente entre ramas. Defiende abriendo la boca pero no es venenosa.",
    veneno: "Inofensiva para humanos; opistoglifa sin relevancia médica.",
    encuentro: "Totalmente inofensiva. No la mate por su apariencia extraña.",
    conservacion: "Preocupación menor.",
    curiosidades: "Su cuerpo es tan delgado que puede pasar por espacios donde otras serpientes no cabrían."
  },
  {
    id: "culebra-perico",
    nombre: "Culebra Perico",
    cientifico: "Senticolis triaspis",
    venenosa: false,
    regiones: ["Montañas", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Leptophis_ahaetulla.jpg?width=800",
    descripcion: "Serpiente arborícola verde brillante de las montañas, con escamas que recuerdan plumas. Endémica de Costa Rica y Panamá.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "80 cm – 1.2 m.",
    habitat: "Bosques nubosos y premontanos de las cordilleras, entre 1.000 y 2.500 m.",
    dieta: "Lagartijas, ranas y huevos de aves.",
    comportamiento: "Diurna y arborícola; ágil entre el dosel. Se confunde fácilmente con víboras verdes.",
    veneno: "Inofensiva para humanos; no representa riesgo.",
    encuentro: "Observe sin tocar. No es venenosa aunque sea verde y arborícola.",
    conservacion: "Preocupación menor; dependiente del bosque de montaña.",
    curiosidades: "Su nombre 'perico' alude al verde intenso y a las escamas que parecen plumas. La fotografía muestra una serpiente verde arborícola similar por escasez de imágenes públicas de esta especie."
  },
  {
    id: "culebra-pantano",
    nombre: "Culebra de Pantano",
    cientifico: "Helicops angulatus",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Helicops_angulatus.jpg?width=800",
    descripcion: "Serpiente acuática robusta de cuerpo oscuro y vientre claro. Habita en aguas quietas, estanques y zanjas.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "50 – 80 cm.",
    habitat: "Cuerpos de agua dulce, pantanos, zanjas y arroyos de tierras bajas.",
    dieta: "Peces, ranas y renacuajos.",
    comportamiento: "Diurna y acuática; buena nadadora. Se defiende mordiendo si se captura.",
    veneno: "Inofensiva para humanos; opistoglifa sin importancia médica.",
    encuentro: "Sin peligro. Frecuente en estanques y arrozales.",
    conservacion: "Preocupación menor.",
    curiosidades: "Los ojos están posicionados en la parte superior de la cabeza, como en un cocodrilo, para ver fuera del agua."
  },
  {
    id: "culebra-ninia",
    nombre: "Culebra Ninia",
    cientifico: "Ninia sebae",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central", "Montañas"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Ninia_sebae.jpg?width=800",
    descripcion: "Pequeña serpiente terrestre de patrón oscuro con manchas claras. Muy común bajo troncos y piedras.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "25 – 45 cm.",
    habitat: "Suelo de bosques, jardines y zonas húmedas; bajo troncos, piedras y hojarasca.",
    dieta: "Lombrices, babosas, insectos y larvas.",
    comportamiento: "Secreta y terrestre; activa de noche. Rara vez vista pero muy abundante.",
    veneno: "Completamente inofensiva; no posee veneno de importancia.",
    encuentro: "Sin peligro alguno. Si la encuentra al jardinear, devuélvala al suelo.",
    conservacion: "Preocupación menor.",
    curiosidades: "Es una de las serpientes más comunes de Costa Rica, aunque casi nunca se ve por sus hábitos discretos."
  },
  {
    id: "pseudoboa",
    nombre: "Pseudoboa",
    cientifico: "Pseudoboa neuwiedii",
    venenosa: false,
    regiones: ["Caribe", "Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Pseudoboa_neuwiedii.jpg?width=800",
    descripcion: "Serpiente terrestre de cuerpo cilíndrico y coloración oscura uniforme. Habita en la hojarasca del bosque húmedo.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "60 cm – 1 m.",
    habitat: "Suelo de bosques húmedos del Caribe y Pacífico sur, en hojarasca.",
    dieta: "Ranas, lagartijas y otras serpientes pequeñas.",
    comportamiento: "Nocturna y terrestre; lenta y críptica. Se defiende abriendo la boca.",
    veneno: "Inofensiva para humanos; opistoglifa sin relevancia médica.",
    encuentro: "No representa peligro. No la mate por su apariencia oscura.",
    conservacion: "Preocupación menor.",
    curiosidades: "Su cuerpo cilíndrico le permite moverse entre la hojarasca sin levantar las hojas."
  },
  {
    id: "culebra-collar",
    nombre: "Culebra de Collar",
    cientifico: "Urotheca fulviceps",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Urotheca_fulviceps.jpg?width=800",
    descripcion: "Serpiente esbelta con una banda clara en el cuello que recuerda un collar. Diurna y rápida.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "50 – 80 cm.",
    habitat: "Bordes de bosque, jardines y zonas abiertas con vegetación baja.",
    dieta: "Lagartijas, ranas e insectos.",
    comportamiento: "Diurna, terrestre y muy ágil; huye rápidamente al detectar movimiento.",
    veneno: "Inofensiva para humanos; no representa riesgo.",
    encuentro: "Sin peligro. Déjela escapar; es beneficiosa controlando lagartijas.",
    conservacion: "Preocupación menor.",
    curiosidades: "El 'collar' claro en el cuello es su marca distintiva más visible."
  },
  {
    id: "culebra-cabecinegra",
    nombre: "Culebra Cabecinegra",
    cientifico: "Tantilla melanocephala",
    venenosa: false,
    regiones: ["Caribe", "Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Tantilla_melanocephala.jpg?width=800",
    descripcion: "Diminuta serpiente de cabeza negra brillante y cuerpo gris o rosado. Muy común bajo piedras y troncos.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "15 – 30 cm.",
    habitat: "Suelo de bosques, jardines y zonas húmedas; bajo piedras, troncos y hojarasca.",
    dieta: "Huevos de hormigas, larvas de insectos y pequeños artrópodos.",
    comportamiento: "Secreta, terrestre y dócil; activa de noche.",
    veneno: "Inofensiva para humanos; veneno débil en colmillos traseros sin relevancia médica.",
    encuentro: "Completamente inofensiva. No confunda su cabeza negra con peligro.",
    conservacion: "Preocupación menor.",
    curiosidades: "Es una de las serpientes más pequeñas del país y pasa casi desapercibida. Fotografía científica de Tantilla melanocephala (Wikimedia Commons)."
  },
  {
    id: "culebra-sabana",
    nombre: "Culebra de Sabana",
    cientifico: "Masticophis mentovarius",
    venenosa: false,
    regiones: ["Pacífico", "Valle Central"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Masticophis_mentovarius.jpg?width=800",
    descripcion: "Serpiente grande, delgada y extremadamente rápida de zonas abiertas. Excelente cazadora de lagartijas y roedores.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "1 – 1.8 m.",
    habitat: "Sabanas, potreros, bordes de bosque seco y áreas abiertas del Pacífico.",
    dieta: "Lagartijas, roedores, aves y huevos.",
    comportamiento: "Diurna, terrestre y muy veloz; difícil de capturar. Se defiende mordiendo.",
    veneno: "Inofensiva para humanos; no es venenosa.",
    encuentro: "Beneficiosa para control de plagas. No la mate por su tamaño.",
    conservacion: "Preocupación menor.",
    curiosidades: "Puede moverse a gran velocidad con la cabeza elevada, como una 'culebra corredora'."
  },
  {
    id: "culebra-lombricera",
    nombre: "Culebra Lombricera",
    cientifico: "Nothopsis rugosus",
    venenosa: false,
    regiones: ["Caribe", "Pacífico"],
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Nothopsis_rugosus.jpg?width=800",
    descripcion: "Serpiente pequeña y secretiva de textura rugosa, asociada a la hojarasca húmeda del bosque.",
    familia: "Colubridae",
    orden: "Squamata",
    tamano: "30 – 50 cm.",
    habitat: "Suelo de bosques húmedos; bajo troncos caídos y hojarasca.",
    dieta: "Lombrices, babosas e invertebrados de suelo.",
    comportamiento: "Nocturna y terrestre; muy críptica y lenta.",
    veneno: "Completamente inofensiva.",
    encuentro: "Sin peligro. Rara de ver en la superficie.",
    conservacion: "Datos insuficientes; posiblemente sensible a la pérdida de hábitat.",
    curiosidades: "Su piel rugosa le ayuda a camuflarse entre la hojarasca descompuesta. Fotografía: Nothopsis rugosus en iNaturalist."
  }
];

/* Alias y especies parecidas (punto 5 — comparador en modal) */
const META_ESPECIES = {
  terciopelo: { alias: ["Cuatro Narices", "Equis"], parecidas: ["ratonera", "boa", "cola-roja"] },
  cascabel: { alias: ["Víbora de Cascabel"], parecidas: ["tamaga", "patoca"] },
  matabuey: { alias: ["Bushmaster", "Víbora X"], parecidas: ["terciopelo", "boa"] },
  bocaraca: { alias: ["Víbora de Pestañas", "Oropel de Pestañas"], parecidas: ["oropel", "culebra-verde", "bejuquilla", "toboba-altura"] },
  oropel: { alias: ["Víbora Verde"], parecidas: ["bocaraca", "culebra-verde", "bejuquilla", "culebra-perico", "toboba-altura"] },
  tamaga: { alias: ["Víbora de Hocico"], parecidas: ["patoca", "terciopelo"] },
  patoca: { alias: ["Víbora Saltarina"], parecidas: ["tamaga", "terciopelo"] },
  "toboba-altura": { parecidas: ["oropel", "bocaraca"] },
  "coral-centroamericana": { alias: ["Coralillo"], parecidas: ["falsa-coral", "falsa-coralillo", "coral-allen"] },
  "coral-allen": { parecidas: ["coral-centroamericana", "falsa-coralillo"] },
  "coral-mosquito": { parecidas: ["coral-centroamericana", "falsa-coralillo"] },
  boa: { alias: ["Boa", "Babilla"], parecidas: ["ratonera", "terciopelo", "zopilota"] },
  "falsa-coral": { alias: ["Serpiente Rey"], parecidas: ["coral-centroamericana", "falsa-coralillo", "coral-allen"] },
  ratonera: { alias: ["Tigra", "Chirrionera"], parecidas: ["terciopelo", "zopilota", "boa", "culebra-sabana"] },
  "culebra-verde": { alias: ["Lora"], parecidas: ["culebra-lora", "bejuquilla", "bocaraca", "oropel"] },
  "culebra-lora": { alias: ["Lora"], parecidas: ["culebra-verde", "bejuquilla"] },
  bejuquilla: { alias: ["Bejuquilla"], parecidas: ["bejuquilla-ciega", "culebra-verde", "bocaraca"] },
  "bejuquilla-ciega": { alias: ["Bejuquilla Ciega"], parecidas: ["bejuquilla", "culebra-verde"] },
  zopilota: { alias: ["Indigo"], parecidas: ["cola-roja", "ratonera", "culebra-sabana"] },
  "falsa-coralillo": { alias: ["Coralillo Falso"], parecidas: ["coral-centroamericana", "falsa-coral"] },
  "cola-roja": { alias: ["Mussurana", "Zopilota Negra"], parecidas: ["zopilota", "terciopelo", "boa"] },
  "culebra-perico": { parecidas: ["oropel", "culebra-verde", "bocaraca"] },
  cantil: { parecidas: ["terciopelo", "tamaga"] }
};

SERPIENTES.forEach(s => {
  const meta = META_ESPECIES[s.id];
  if (meta) {
    if (meta.alias) s.alias = meta.alias;
    if (meta.parecidas) s.parecidas = meta.parecidas;
  }
});

/* Corrige fotos con nombres de archivo verificados en Wikimedia Commons */
function wikiImg(archivo) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${archivo}?width=800`;
}

const CORREGIR_IMAGEN = {
  boa: "Red-tailed_boa_(Boa_constrictor_constrictor)_Rio_Napo.jpg",
  "culebra-listada": "Drymobius_margaritiferus,_Northern_Speckled_Racer,_Tamaulipas.jpg",
  "bejuquilla-ciega": "Imantodes_cenchoa_(Yasuni).jpg",
  "culebra-tierra": "Geophis_nigroalbus.png",
  "culebra-pantano": "Helicops_angulatus.jpg",
  "culebra-ninia": "Ninia-sebae.jpg",
  "culebra-collar": "Urotheca_fulviceps.jpg",
  pseudoboa: "Pseudoboa_neuwiedii.jpg",
  "culebra-sabana": "Masticophis_mentovarius.jpg"
};

/* Fotos verificadas de fuentes alternativas (iNaturalist / Wikimedia directo) */
const IMAGENES_FIJAS = {
  "culebra-ciega": "https://inaturalist-open-data.s3.amazonaws.com/photos/32541172/large.jpg",
  "culebra-cabecinegra": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Tantilla_melanocephala_from_the_Atlantic_Forest_%2810.3897-zookeys.787.26946%29_Figure_4_%28cropped%29.jpg",
  "culebra-lombricera": "https://inaturalist-open-data.s3.amazonaws.com/photos/440581315/large.jpg"
};

SERPIENTES.forEach(s => {
  if (CORREGIR_IMAGEN[s.id]) s.imagen = wikiImg(CORREGIR_IMAGEN[s.id]);
  if (IMAGENES_FIJAS[s.id]) s.imagen = IMAGENES_FIJAS[s.id];
});

/* Etiquetas de identificación rápida por especie */
const FILTROS_RAPIDOS = {
  terciopelo: ["marron", "suelo", "grande", "triangular"],
  cascabel: ["marron", "suelo", "mediana", "triangular"],
  matabuey: ["marron", "suelo", "grande", "triangular"],
  bocaraca: ["verde", "amarilla", "arbol", "pequena", "triangular"],
  oropel: ["verde", "arbol", "mediana", "triangular"],
  tamaga: ["marron", "suelo", "pequena", "triangular"],
  patoca: ["marron", "suelo", "mediana", "triangular"],
  "toboba-altura": ["verde", "arbol", "pequena", "triangular"],
  "coral-centroamericana": ["anillada", "suelo", "mediana"],
  "coral-allen": ["anillada", "suelo", "mediana"],
  "coral-mosquito": ["anillada", "suelo", "mediana"],
  "serpiente-mar": ["oscura", "amarilla", "agua", "mediana"],
  cantil: ["marron", "suelo", "agua", "mediana", "triangular"],
  boa: ["marron", "suelo", "arbol", "grande"],
  "boa-arboricola": ["marron", "arbol", "mediana"],
  "falsa-coral": ["anillada", "suelo", "mediana"],
  ratonera: ["amarilla", "oscura", "arbol", "suelo", "grande"],
  "culebra-verde": ["verde", "arbol", "mediana"],
  "culebra-lora": ["verde", "arbol", "mediana"],
  bejuquilla: ["verde", "arbol", "mediana"],
  "culebra-ciega": ["marron", "suelo", "pequena", "subterranea"],
  zopilota: ["oscura", "suelo", "grande"],
  "falsa-coralillo": ["anillada", "suelo", "mediana"],
  "culebra-listada": ["moteada", "suelo", "mediana"],
  "culebra-gato": ["moteada", "suelo", "arbol", "pequena"],
  "cola-roja": ["oscura", "suelo", "grande"],
  "culebra-tierra": ["marron", "suelo", "pequena", "subterranea"],
  "culebra-semiacuatica": ["rayada", "agua", "suelo", "mediana"],
  "bejuquilla-ciega": ["arbol", "mediana", "marron"],
  "culebra-perico": ["verde", "arbol", "mediana"],
  "culebra-pantano": ["oscura", "agua", "pequena"],
  "culebra-ninia": ["moteada", "suelo", "pequena"],
  pseudoboa: ["oscura", "suelo", "mediana"],
  "culebra-collar": ["moteada", "suelo", "pequena"],
  "culebra-cabecinegra": ["oscura", "suelo", "pequena"],
  "culebra-sabana": ["marron", "suelo", "grande"],
  "culebra-lombricera": ["marron", "suelo", "pequena"]
};

SERPIENTES.forEach(s => {
  if (FILTROS_RAPIDOS[s.id]) s.idRapido = FILTROS_RAPIDOS[s.id];
});

/* ================================================================
   UTILIDADES
   ================================================================ */
const PLACEHOLDER = "https://placehold.co/600x400/0a1f0e/c9a84c?text=";

function textoBusqueda(s) {
  const alias = (s.alias || []).join(" ");
  return `${s.nombre} ${s.cientifico} ${s.regiones.join(" ")} ${alias}`.toLowerCase();
}

function buscarPorId(id) {
  return SERPIENTES.find(s => s.id === id) || null;
}

function urlRespaldo(serpiente) {
  return PLACEHOLDER + encodeURIComponent(serpiente.nombre);
}

function manejarErrorImagen(img, serpiente) {
  if (serpiente.imagenAlt && img.dataset.intento !== "alt") {
    img.dataset.intento = "alt";
    img.src = serpiente.imagenAlt;
    return;
  }
  img.onerror = null;
  img.src = urlRespaldo(serpiente);
  const contenedor = img.closest(".tarjeta__figura") || img.closest(".modal__media");
  if (contenedor) contenedor.classList.add("tarjeta__figura--sin-foto", "modal__media--sin-foto");
}

// Texto corto (2 oraciones) para audio de tarjeta
function resumenAudio(s) {
  const tipo = s.venenosa ? "Es una serpiente venenosa." : "Es una serpiente no venenosa.";
  return `${s.nombre}, nombre científico ${s.cientifico}. ${tipo} ${s.descripcion}`;
}

// Texto completo y detallado para audio del modal
function textoCompletoAudio(s) {
  return [
    `${s.nombre}. Nombre científico: ${s.cientifico}.`,
    `Familia ${s.familia}, orden ${s.orden}.`,
    s.venenosa ? "Es una serpiente venenosa." : "Es una serpiente no venenosa.",
    `Tamaño promedio: ${s.tamano}`,
    `Hábitat y distribución: ${s.habitat}`,
    `Dieta: ${s.dieta}`,
    `Comportamiento: ${s.comportamiento}`,
    `Sobre su veneno: ${s.veneno}`,
    `En caso de encuentro o mordedura: ${s.encuentro}`,
    `Estado de conservación: ${s.conservacion}`,
    `Curiosidades: ${s.curiosidades}`
  ].join(" ");
}

/* ================================================================
   MOTOR DE AUDIO — Web Speech API (speechSynthesis)
   ================================================================ */
const sintesis = window.speechSynthesis;
const soportaVoz = typeof sintesis !== "undefined";
let vocesDisponibles = [];
let botonSonandoActual = null; // botón que muestra el estado "sonando"

// Carga de voces (puede ser asíncrona en algunos navegadores)
function cargarVoces() {
  if (!soportaVoz) return;
  vocesDisponibles = sintesis.getVoices();
}
if (soportaVoz) {
  cargarVoces();
  sintesis.onvoiceschanged = cargarVoces;
}

// Selecciona la mejor voz en español (preferiblemente femenina)
function elegirVoz() {
  if (!vocesDisponibles.length) cargarVoces();
  const prioridadLang = ["es-CR", "es-MX", "es-419", "es-ES", "es"];
  const esEspanol = (v) => v.lang && v.lang.toLowerCase().startsWith("es");
  const pareceFemenina = (v) => /female|mujer|mónica|monica|paulina|esperanza|helena|laura|sabina|google español/i.test(v.name);

  // Buscar por prioridad de idioma + voz femenina
  for (const lang of prioridadLang) {
    const candidatas = vocesDisponibles.filter(v => v.lang && v.lang.toLowerCase().startsWith(lang.toLowerCase()));
    const fem = candidatas.find(pareceFemenina);
    if (fem) return fem;
    if (candidatas.length) return candidatas[0];
  }
  // Cualquier voz en español
  const cualquierEs = vocesDisponibles.find(esEspanol);
  return cualquierEs || null;
}

// Detiene cualquier reproducción en curso y limpia el estado visual
function detenerAudio() {
  if (soportaVoz) sintesis.cancel();
  restaurarBotonSonando();
}

function restaurarBotonSonando() {
  if (botonSonandoActual) {
    const b = botonSonandoActual;
    b.classList.remove("boton--sonando");
    b.innerHTML = b.dataset.textoOriginal || b.innerHTML;
    botonSonandoActual = null;
  }
  // Estado del modal
  estadoAudioModal.classList.remove("modal__estado-audio--activo");
}

/**
 * Reproduce un texto. Maneja el cambio visual del botón a "Detener".
 * Si se vuelve a pulsar el mismo botón mientras suena, se detiene (toggle).
 */
function reproducir(texto, boton, opciones = {}) {
  if (!soportaVoz) return;

  // Toggle: si este botón ya está sonando, detener.
  const yaSonando = boton && boton === botonSonandoActual;
  detenerAudio();
  if (yaSonando) return;

  const u = new SpeechSynthesisUtterance(texto);
  const voz = elegirVoz();
  if (voz) {
    u.voice = voz;
    u.lang = voz.lang;
  } else {
    u.lang = "es-MX"; // respaldo
  }
  u.rate = 0.85;  // velocidad lenta solicitada
  u.pitch = 1.0;
  u.volume = 1.0;

  // Estado visual del botón
  if (boton) {
    boton.dataset.textoOriginal = boton.dataset.textoOriginal || boton.innerHTML;
    boton.classList.add("boton--sonando");
    boton.innerHTML = "⏹ Detener";
    botonSonandoActual = boton;
  }
  if (opciones.esModal) {
    estadoAudioModal.classList.add("modal__estado-audio--activo");
  }

  u.onend = restaurarBotonSonando;
  u.onerror = restaurarBotonSonando;

  sintesis.speak(u);
}

/* ================================================================
   RENDERIZADO DE TARJETAS
   ================================================================ */
const cuadricula = document.getElementById("cuadricula");
const conteo = document.getElementById("conteo");

function crearTarjeta(s) {
  const art = document.createElement("article");
  art.className = "tarjeta";
  art.dataset.id = s.id;
  art.dataset.venenosa = s.venenosa ? "venenosa" : "segura";
  art.dataset.regiones = s.regiones.join("|").toLowerCase();
  art.dataset.busqueda = textoBusqueda(s);
  if (s.idRapido) art.dataset.idrapido = s.idRapido.join("|");

  const insigniaClase = s.venenosa ? "tarjeta__insignia--venenosa" : "tarjeta__insignia--segura";
  const insigniaTexto = s.venenosa ? "⚠️ VENENOSA" : "✅ NO VENENOSA";
  const chipsHTML = s.regiones.map(r => `<span class="chip">${r}</span>`).join("");

  art.innerHTML = `
    <figure class="tarjeta__figura">
      <span class="tarjeta__insignia ${insigniaClase}">${insigniaTexto}</span>
      <img class="tarjeta__imagen" src="${s.imagen}" alt="Fotografía de ${s.nombre} (${s.cientifico})"
           loading="lazy" referrerpolicy="no-referrer" />
    </figure>
    <div class="tarjeta__cuerpo">
      <h3 class="tarjeta__nombre">${s.nombre}</h3>
      <p class="tarjeta__cientifico">${s.cientifico}</p>
      <div class="chips">${chipsHTML}</div>
      <p class="tarjeta__descripcion">${s.descripcion}</p>
      <button class="tarjeta__expandir" type="button">Leer más</button>
      <div class="tarjeta__acciones">
        <button class="boton boton--primario" data-accion="detalle">🔍 Ver Detalle</button>
        <button class="boton boton--secundario" data-accion="escuchar">🔊 Escuchar</button>
      </div>
    </div>
  `;

  // Imagen con respaldo
  const imgTarjeta = art.querySelector(".tarjeta__imagen");
  imgTarjeta.addEventListener("error", () => manejarErrorImagen(imgTarjeta, s));

  // Expandir / contraer descripción
  const desc = art.querySelector(".tarjeta__descripcion");
  const btnExpandir = art.querySelector(".tarjeta__expandir");
  btnExpandir.addEventListener("click", () => {
    const expandida = desc.classList.toggle("tarjeta__descripcion--expandida");
    btnExpandir.textContent = expandida ? "Leer menos" : "Leer más";
  });

  // Ver detalle (también al hacer clic en la imagen)
  const abrir = () => abrirModal(s);
  art.querySelector('[data-accion="detalle"]').addEventListener("click", abrir);
  art.querySelector(".tarjeta__figura").addEventListener("click", abrir);
  art.querySelector(".tarjeta__figura").style.cursor = "pointer";

  // Escuchar resumen
  art.querySelector('[data-accion="escuchar"]').addEventListener("click", (e) => {
    if (!soportaVoz) { alert("Tu navegador no soporta síntesis de voz."); return; }
    reproducir(resumenAudio(s), e.currentTarget);
  });

  return art;
}

function renderizar(lista) {
  cuadricula.innerHTML = "";
  if (!lista.length) {
    cuadricula.innerHTML = `<p class="galeria__vacio">No se encontraron serpientes que coincidan con la búsqueda.</p>`;
    conteo.innerHTML = "";
    return;
  }
  const frag = document.createDocumentFragment();
  lista.forEach(s => frag.appendChild(crearTarjeta(s)));
  cuadricula.appendChild(frag);
}

/* ================================================================
   FILTROS Y BÚSQUEDA
   ================================================================ */
let filtroActual = "todas";
let regionActual = null;
let filtroRapidoActual = null;
const buscador = document.getElementById("buscador");

function listaFiltrada() {
  const termino = buscador.value.trim().toLowerCase();
  return SERPIENTES.filter(s => {
    if (filtroActual === "venenosa" && !s.venenosa) return false;
    if (filtroActual === "segura" && s.venenosa) return false;
    if (filtroActual === "region" && regionActual) {
      if (!s.regiones.map(r => r.toLowerCase()).includes(regionActual.toLowerCase())) return false;
    }

    if (filtroRapidoActual) {
      const tags = s.idRapido || [];
      if (!tags.includes(filtroRapidoActual)) return false;
    }

    if (termino && !textoBusqueda(s).includes(termino)) return false;
    return true;
  });
}

function actualizarVista() {
  const lista = listaFiltrada();
  renderizar(lista);
  const total = SERPIENTES.length;
  let extra = "";
  if (filtroRapidoActual) {
    const btn = document.querySelector(`[data-rapido="${filtroRapidoActual}"]`);
    if (btn) extra = ` · Filtro: <strong>${btn.textContent.trim()}</strong>`;
  }
  conteo.innerHTML = `Mostrando <strong>${lista.length}</strong> de <strong>${total}</strong> especies${extra}`;
}

// Botones de filtro principales
const botonesFiltro = document.querySelectorAll(".filtros__boton[data-filtro]");
const selectorRegionWrap = document.getElementById("selectorRegionWrap");
const selectorRegion = document.getElementById("selectorRegion");

// Construye los botones de región a partir de los datos
(function construirRegiones() {
  const set = new Set();
  SERPIENTES.forEach(s => s.regiones.forEach(r => set.add(r)));
  [...set].sort().forEach(r => {
    const b = document.createElement("button");
    b.className = "filtros__boton";
    b.dataset.region = r;
    b.textContent = r;
    b.addEventListener("click", () => {
      regionActual = r;
      selectorRegion.querySelectorAll("button").forEach(x => x.classList.remove("filtros__boton--activo"));
      b.classList.add("filtros__boton--activo");
      actualizarVista();
    });
    selectorRegion.appendChild(b);
  });
})();

botonesFiltro.forEach(boton => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach(b => b.classList.remove("filtros__boton--activo"));
    boton.classList.add("filtros__boton--activo");
    filtroActual = boton.dataset.filtro;

    if (filtroActual === "region") {
      selectorRegionWrap.style.display = "block";
      // Seleccionar la primera región por defecto si no hay ninguna
      if (!regionActual) {
        const primera = selectorRegion.querySelector("button");
        if (primera) { regionActual = primera.dataset.region; primera.classList.add("filtros__boton--activo"); }
      }
    } else {
      selectorRegionWrap.style.display = "none";
      regionActual = null;
      selectorRegion.querySelectorAll("button").forEach(x => x.classList.remove("filtros__boton--activo"));
    }
    actualizarVista();
  });
});

// Búsqueda en tiempo real
buscador.addEventListener("input", actualizarVista);

// Panel de filtros colapsable en móvil / tablet
const toggleFiltros = document.getElementById("toggleFiltros");
const panelFiltros = document.getElementById("panelFiltros");

function hayFiltrosActivos() {
  return filtroActual !== "todas" || filtroRapidoActual !== null || regionActual !== null;
}

function actualizarToggleFiltros() {
  if (!toggleFiltros) return;
  const activos = hayFiltrosActivos();
  toggleFiltros.classList.toggle("controles__toggle--activo", activos);
  toggleFiltros.querySelector(".controles__toggle-icon").textContent = activos ? "●" : "▾";
  if (activos && panelFiltros && window.matchMedia("(max-width: 768px)").matches) {
    panelFiltros.classList.add("controles__panel--abierto");
    toggleFiltros.classList.add("controles__toggle--abierto");
    toggleFiltros.setAttribute("aria-expanded", "true");
  }
}

if (toggleFiltros && panelFiltros) {
  toggleFiltros.addEventListener("click", () => {
    const abierto = panelFiltros.classList.toggle("controles__panel--abierto");
    toggleFiltros.classList.toggle("controles__toggle--abierto", abierto);
    toggleFiltros.setAttribute("aria-expanded", abierto ? "true" : "false");
    if (!hayFiltrosActivos()) {
      toggleFiltros.querySelector(".controles__toggle-icon").textContent = abierto ? "▴" : "▾";
    }
  });
}

const actualizarVistaOriginal = actualizarVista;
actualizarVista = function () {
  actualizarVistaOriginal();
  actualizarToggleFiltros();
};

// Filtros de identificación rápida
document.querySelectorAll(".filtros__boton[data-rapido]").forEach(boton => {
  boton.addEventListener("click", () => {
    const id = boton.dataset.rapido;
    const yaActivo = boton.classList.contains("filtros__boton--activo");

    document.querySelectorAll(".filtros__boton[data-rapido]").forEach(b => {
      b.classList.remove("filtros__boton--activo");
    });

    if (yaActivo) {
      filtroRapidoActual = null;
    } else {
      boton.classList.add("filtros__boton--activo");
      filtroRapidoActual = id;
    }
    actualizarVista();
  });
});

/* ================================================================
   MODAL DE DETALLE
   ================================================================ */
const modal = document.getElementById("modal");
const modalCerrar = document.getElementById("modalCerrar");
const modalImagen = document.getElementById("modalImagen");
const modalInsignia = document.getElementById("modalInsignia");
const modalNombre = document.getElementById("modalNombre");
const modalCientifico = document.getElementById("modalCientifico");
const modalSecciones = document.getElementById("modalSecciones");
const modalAudioBtn = document.getElementById("modalAudioBtn");
const estadoAudioModal = document.getElementById("modalEstadoAudio");
const avisoSinVoz = document.getElementById("avisoSinVoz");
const modalPanel = document.getElementById("modalPanel");
let serpienteActual = null;
let ultimoFoco = null;

function seccion(titulo, texto, alerta = false) {
  return `
    <div class="seccion ${alerta ? "seccion--alerta" : ""}">
      <h3 class="seccion__titulo">${titulo}</h3>
      <p class="seccion__texto">${texto}</p>
    </div>`;
}

function seccionParecidas(s) {
  if (!s.parecidas || !s.parecidas.length) return "";
  const botones = s.parecidas
    .map(id => {
      const otra = buscarPorId(id);
      if (!otra) return "";
      const clase = otra.venenosa ? "parecida-btn parecida-btn--venenosa" : "parecida-btn";
      return `<button type="button" class="${clase}" data-especie="${id}">${otra.nombre}</button>`;
    })
    .filter(Boolean)
    .join("");
  if (!botones) return "";
  return `
    <div class="seccion">
      <h3 class="seccion__titulo">🔀 Se confunde con</h3>
      <p class="seccion__texto">Estas especies tienen apariencia similar. Compare antes de actuar:</p>
      <div class="parecidas">${botones}</div>
    </div>`;
}

function abrirModal(s) {
  serpienteActual = s;
  ultimoFoco = document.activeElement;

  modalImagen.src = s.imagen;
  modalImagen.alt = `Fotografía de ${s.nombre} (${s.cientifico})`;
  modalImagen.referrerPolicy = "no-referrer";
  delete modalImagen.dataset.intento;
  modalImagen.onerror = () => manejarErrorImagen(modalImagen, s);
  document.querySelector(".modal__media")?.classList.remove("modal__media--sin-foto");

  modalInsignia.textContent = s.venenosa ? "⚠️ VENENOSA" : "✅ NO VENENOSA";
  modalInsignia.className = "modal__insignia " + (s.venenosa ? "tarjeta__insignia--venenosa" : "tarjeta__insignia--segura");

  modalNombre.textContent = s.nombre;
  modalCientifico.textContent = s.cientifico;

  modalSecciones.innerHTML =
    seccion("🧬 Clasificación", `Familia <em>${s.familia}</em>, orden <em>${s.orden}</em>.`) +
    seccion("📏 Tamaño promedio", s.tamano) +
    seccion("🗺️ Hábitat y distribución", s.habitat) +
    seccion("🍽️ Dieta", s.dieta) +
    seccion("🐍 Comportamiento", s.comportamiento) +
    seccion(s.venenosa ? "☠️ Veneno" : "🛡️ ¿Peligrosa?", s.veneno, s.venenosa) +
    seccion("🚑 En caso de encuentro o mordedura", s.encuentro, s.venenosa) +
    seccion("🌿 Estado de conservación", s.conservacion) +
    seccion("✨ Curiosidades", s.curiosidades) +
    seccionParecidas(s);

  modalSecciones.querySelectorAll("[data-especie]").forEach(btn => {
    btn.addEventListener("click", () => {
      const otra = buscarPorId(btn.dataset.especie);
      if (otra) abrirModal(otra);
    });
  });

  // Respaldo si no hay síntesis de voz
  if (!soportaVoz) {
    modalAudioBtn.style.display = "none";
    avisoSinVoz.style.display = "inline";
  } else {
    modalAudioBtn.style.display = "";
    avisoSinVoz.style.display = "none";
  }

  modal.classList.add("modal--abierto");
  document.body.style.overflow = "hidden";
  modalCerrar.focus();
  modalPanel.scrollTop = 0;
}

function cerrarModal() {
  detenerAudio();
  modal.classList.remove("modal--abierto");
  document.body.style.overflow = "";
  // Restaurar texto del botón de audio del modal
  modalAudioBtn.innerHTML = "🔊 Escuchar descripción completa";
  modalAudioBtn.classList.remove("boton--sonando");
  if (ultimoFoco) ultimoFoco.focus();
  serpienteActual = null;
}

// Botón de audio del modal (descripción completa)
modalAudioBtn.addEventListener("click", () => {
  if (!serpienteActual) return;
  modalAudioBtn.dataset.textoOriginal = "🔊 Escuchar descripción completa";
  reproducir(textoCompletoAudio(serpienteActual), modalAudioBtn, { esModal: true });
});

modalCerrar.addEventListener("click", cerrarModal);

// Cerrar al hacer clic fuera del contenido
modal.addEventListener("click", (e) => {
  if (e.target === modal) cerrarModal();
});

// Accesibilidad por teclado: ESC cierra; Tab queda atrapado dentro del modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("modal--abierto")) {
    cerrarModal();
  }
  if (e.key === "Tab" && modal.classList.contains("modal--abierto")) {
    const focusables = modal.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    const primero = focusables[0];
    const ultimo = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault(); ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault(); primero.focus();
    }
  }
});

// Detener audio si el usuario abandona la pestaña
document.addEventListener("visibilitychange", () => {
  if (document.hidden) detenerAudio();
});

/* ================================================================
   NAVEGACIÓN POR SECCIONES
   ================================================================ */
const MAPA_SECCIONES = {
  diccionario: "seccion-diccionario",
  mitos: "seccion-mitos",
  auxilios: "seccion-auxilios",
  corales: "seccion-corales",
  casa: "seccion-casa"
};

function cambiarSeccion(id) {
  if (!MAPA_SECCIONES[id]) return;

  document.querySelectorAll(".seccion-panel").forEach(panel => {
    panel.classList.remove("seccion-panel--activa");
    panel.hidden = true;
  });

  document.querySelectorAll(".nav-secciones__tab").forEach(tab => {
    tab.classList.remove("nav-secciones__tab--activa");
    tab.setAttribute("aria-selected", "false");
  });

  const panel = document.getElementById(MAPA_SECCIONES[id]);
  const tab = document.querySelector(`.nav-secciones__tab[data-seccion="${id}"]`);

  if (panel) {
    panel.classList.add("seccion-panel--activa");
    panel.hidden = false;
  }
  if (tab) {
    tab.classList.add("nav-secciones__tab--activa");
    tab.setAttribute("aria-selected", "true");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-secciones__tab").forEach(tab => {
  tab.addEventListener("click", () => cambiarSeccion(tab.dataset.seccion));
});

/* ================================================================
   INICIO
   ================================================================ */
actualizarVista();

document.querySelectorAll(".comparador__btn[data-especie]").forEach(btn => {
  btn.addEventListener("click", () => {
    const s = buscarPorId(btn.dataset.especie);
    if (!s) return;
    cambiarSeccion("diccionario");
    setTimeout(() => abrirModal(s), 300);
  });
});

(function abrirDesdeUrl() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("especie");
  const seccion = params.get("seccion");
  if (seccion && MAPA_SECCIONES[seccion]) cambiarSeccion(seccion);
  if (!id) return;
  const s = buscarPorId(id);
  if (s) {
    cambiarSeccion("diccionario");
    setTimeout(() => abrirModal(s), 400);
  }
})();
