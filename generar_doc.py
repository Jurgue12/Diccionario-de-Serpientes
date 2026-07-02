# -*- coding: utf-8 -*-
"""Genera el documento Word de la Practica Integradora Final de Multimedios
para el proyecto 'Serpientes de Costa Rica'."""

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

VERDE = RGBColor(0x1a, 0x3a, 0x1f)
DORADO = RGBColor(0x9a, 0x7d, 0x1f)
GRIS = RGBColor(0x55, 0x55, 0x55)

doc = Document()

# Estilo base del cuerpo
normal = doc.styles["Normal"]
normal.font.name = "Calibri"
normal.font.size = Pt(11)

def set_heading_color(p, color):
    for run in p.runs:
        run.font.color.rgb = color

def h1(texto):
    p = doc.add_heading(texto, level=1)
    set_heading_color(p, VERDE)
    return p

def h2(texto):
    p = doc.add_heading(texto, level=2)
    set_heading_color(p, VERDE)
    return p

def h3(texto):
    p = doc.add_heading(texto, level=3)
    set_heading_color(p, DORADO)
    return p

def par(texto, italic=False):
    p = doc.add_paragraph(texto)
    if italic:
        for r in p.runs:
            r.italic = True
    return p

def bullet(texto):
    return doc.add_paragraph(texto, style="List Bullet")

def numbered(texto):
    return doc.add_paragraph(texto, style="List Number")

def completar(texto):
    p = doc.add_paragraph()
    r = p.add_run("[COMPLETAR: " + texto + "]")
    r.bold = True
    r.font.color.rgb = RGBColor(0xb0, 0x30, 0x20)
    return p

def tabla(encabezados, filas):
    t = doc.add_table(rows=1, cols=len(encabezados))
    t.style = "Light Grid Accent 1"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr = t.rows[0].cells
    for i, e in enumerate(encabezados):
        hdr[i].text = e
        for p in hdr[i].paragraphs:
            for r in p.runs:
                r.bold = True
    for fila in filas:
        celdas = t.add_row().cells
        for i, val in enumerate(fila):
            celdas[i].text = val
    return t

# ============================================================
# PORTADA
# ============================================================
titulo = doc.add_paragraph()
titulo.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = titulo.add_run("Práctica Integradora Final · Multimedios")
r.bold = True
r.font.size = Pt(13)
r.font.color.rgb = GRIS

sub = doc.add_paragraph()
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = sub.add_run("\nSerpientes de Costa Rica")
r.bold = True
r.font.size = Pt(28)
r.font.color.rgb = VERDE

sub2 = doc.add_paragraph()
sub2.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = sub2.add_run("Diccionario pictórico, auditivo y científico interactivo")
r.italic = True
r.font.size = Pt(14)
r.font.color.rgb = DORADO

doc.add_paragraph("\n\n")
for etiqueta in ["Nombre del estudiante", "Carné", "Curso", "Profesor(a)", "Fecha de entrega"]:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(etiqueta + ": ")
    run.bold = True
    p.add_run("____________________________")

doc.add_page_break()

# ============================================================
# INTRODUCCION
# ============================================================
h1("Introducción")
par("Este documento describe el desarrollo de una aplicación multimedia interactiva "
    "titulada «Serpientes de Costa Rica». Se trata de una guía digital que reúne "
    "veintiocho especies de serpientes del país, tanto venenosas como no venenosas, "
    "y de cada una presenta su fotografía, su nombre común y científico, la región "
    "donde habita y una descripción detallada que abarca su biología, el riesgo que "
    "representa y qué hacer ante un encuentro o una mordedura.")
par("La idea surge de un problema real: en Costa Rica muchas serpientes mueren por el "
    "miedo y la confusión de las personas, que no distinguen una especie peligrosa de "
    "una inofensiva. La aplicación busca dar información clara y accesible para reducir "
    "ese miedo, ayudar a identificar las especies y orientar sobre cómo actuar, "
    "combinando texto, imagen, sonido y animación en una sola interfaz.")
par("El trabajo se organiza siguiendo las fases del curso: planificación, diseño, "
    "producción de medios, desarrollo y evaluación.")

# ============================================================
# 1. PLANIFICACION
# ============================================================
h1("1. Fase de planificación")

h2("1.1 Conceptualización")
h3("Tipo de aplicación")
par("Es una aplicación multimedia interactiva de tipo hipermedia, desarrollada como "
    "página web. Integra varios medios (texto, imágenes, sonido y animación) y permite "
    "una navegación no lineal: el usuario decide qué ver y en qué orden, en lugar de "
    "seguir una secuencia fija.")

h3("Público objetivo")
bullet("Estudiantes de secundaria y universidad interesados en biología o ciencias naturales.")
bullet("Personas que viven o trabajan en zonas rurales y agrícolas, donde los encuentros con serpientes son frecuentes.")
bullet("Excursionistas, guías de turismo y público general que visita áreas naturales.")
par("En general, personas de 15 años en adelante, con un manejo básico de dispositivos "
    "y sin conocimientos previos de herpetología.")

h3("Objetivo de comunicación")
par("Informar y concientizar a la población sobre las serpientes de Costa Rica, de modo "
    "que las personas puedan identificarlas, comprender el riesgo real de cada una y "
    "saber cómo reaccionar de forma correcta, promoviendo el respeto hacia estos "
    "animales en lugar del temor o su eliminación injustificada.")

h3("Conceptos aplicados")
tabla(["Concepto", "Cómo se aplica en la aplicación"],
      [["Hipertexto", "Textos enlazados y ampliables: el botón «Leer más» y los botones de cada tarjeta llevan a contenido más profundo dentro de la misma aplicación."],
       ["Navegación", "Filtros por tipo y región, buscador en tiempo real y apertura de fichas detalladas en una ventana modal."],
       ["Interactividad", "El usuario hace clic, escribe en el buscador, abre fichas y activa la narración por voz cuando lo desea."],
       ["Retroalimentación", "Respuestas visuales inmediatas: el botón de filtro activo se resalta, aparece un contador de resultados, el botón de audio cambia a «Detener» y muestra un punto que parpadea mientras se reproduce."]])

h2("1.2 Comunicación y narrativa")
h3("Semiótica (significante y significado)")
par("El diseño usa signos visuales para transmitir significado sin necesidad de leer:")
bullet("El color rojo junto al ícono de advertencia (significante) comunica «peligro / serpiente venenosa» (significado).")
bullet("El color verde con un ícono de visto bueno indica «especie inofensiva».")
bullet("El dorado sobre fondo verde oscuro evoca valor, prestigio y la idea de una exhibición de museo o una guía de campo de calidad.")
bullet("La tipografía con serifas (Playfair Display) en los nombres transmite autoridad científica y seriedad editorial.")

h3("Narrativa audiovisual e intencionalidad")
par("La aplicación está pensada como un recorrido por la biodiversidad de serpientes "
    "del país, con el tono de una exhibición de museo. La intención del mensaje no es "
    "asustar, sino educar y proteger; por eso la información sobre el veneno siempre va "
    "acompañada de la indicación de qué hacer, y se incluyen datos curiosos que generan "
    "aprecio por cada especie.")

h3("Estructura narrativa")
par("El contenido sigue una secuencia que va de lo general a lo particular:")
numbered("Presentación: el encabezado introduce el tema y crea ambiente.")
numbered("Exploración: la galería permite recorrer todas las especies y filtrarlas.")
numbered("Profundización: cada ficha cuenta la «historia» de una serpiente, de su identificación a su biología y su riesgo.")
numbered("Cierre y llamado a la acción: el pie de página entrega la información de emergencia ante una mordedura.")

h2("1.3 Diseño centrado en el usuario (UX)")
h3("Usuarios, tareas y metas")
tabla(["Perfil de usuario", "Tarea principal", "Meta"],
      [["Estudiante", "Buscar una especie por nombre y leer su información.", "Aprender y estudiar para un trabajo o examen."],
       ["Persona de zona rural", "Identificar rápido si una serpiente es peligrosa.", "Tomar una decisión segura en el momento."],
       ["Excursionista / turista", "Explorar las especies de una región.", "Conocer la fauna del lugar que visita."]])

h3("Modelo de interacción humano-computador")
par("Se siguió el modelo de interacción de Donald Norman, basado en el ciclo de "
    "ejecución y evaluación. Los botones y campos tienen affordances claros (se ven "
    "como elementos en los que se puede hacer clic o escribir), el mapeo entre la "
    "acción y el resultado es directo (al pulsar un filtro, la galería cambia de "
    "inmediato) y cada acción produce una respuesta visible que confirma lo ocurrido. "
    "Así se reduce la distancia entre lo que el usuario quiere hacer y lo que la "
    "interfaz le permite hacer.")

h3("Flujo de navegación")
par("El usuario entra y ve el encabezado y la galería completa. Desde ahí puede: "
    "filtrar por tipo o región, buscar por texto, expandir la descripción de una "
    "tarjeta, abrir la ficha completa de una especie o escuchar la narración. Desde la "
    "ficha puede volver a la galería cerrando la ventana. El mapa de navegación "
    "detallado se incluye en la sección 2.2.")

h2("1.4 Percepción y cognición")
h3("Carga cognitiva")
par("Para no saturar al usuario con información, las tarjetas muestran solo un resumen "
    "de dos líneas y el detalle completo se revela bajo demanda («Leer más» y la ficha "
    "ampliada). Esta revelación progresiva mantiene baja la carga cognitiva. Además, la "
    "información se agrupa en bloques con títulos (chunking), lo que facilita procesarla.")
h3("Atención y memoria")
par("La atención se guía con contraste y color: las etiquetas de peligro destacan sobre "
    "el fondo oscuro y la animación sutil del encabezado atrae la mirada sin distraer. "
    "Para la memoria se aprovecha la consistencia: los mismos colores e íconos "
    "significan siempre lo mismo, y se favorece el reconocimiento sobre el recuerdo, "
    "porque los filtros y el buscador están siempre visibles en lugar de esconderse en "
    "menús.")
h3("Justificación de decisiones")
par("El fondo oscuro reduce la fatiga visual y hace resaltar las fotografías y los "
    "colores de alerta. La tipografía grande con serifas en los nombres jerarquiza la "
    "información, y el límite de dos líneas en la descripción evita el bloque de texto "
    "que desanima la lectura.")

# ============================================================
# 2. DISENO
# ============================================================
h1("2. Fase de diseño")

h2("2.1 Diseño de interfaz")
h3("Prototipo")
par("Se partió de un boceto de baja fidelidad (encabezado, barra de filtros, "
    "cuadrícula de tarjetas y ventana de detalle) que luego se llevó a alta fidelidad "
    "directamente en código HTML y CSS, ya que la herramienta de desarrollo es la misma "
    "que la de entrega.")
completar("Insertar aquí la captura del boceto o wireframe inicial y una captura de la interfaz final.")

h3("Color, tipografía y jerarquía visual")
par("La paleta está definida con variables CSS para mantener coherencia en toda la "
    "aplicación:")
tabla(["Color", "Código", "Uso"],
      [["Verde selva oscuro", "#0a1f0e / #1a3a1f", "Fondos y encabezado."],
       ["Negro intenso", "#06120a", "Base del degradado de fondo."],
       ["Dorado", "#c9a84c", "Acentos, bordes y botones principales."],
       ["Crema", "#f3ecdd", "Texto de lectura."],
       ["Rojo", "#c0392b", "Alertas y especies venenosas."],
       ["Verde claro", "#4e8d4f", "Especies no venenosas."]])
par("Tipografías: Playfair Display (con serifas) para títulos y nombres, y Lato (sin "
    "serifas) para el cuerpo del texto. La jerarquía visual va del título del "
    "encabezado a los nombres de las especies, luego el nombre científico y, por "
    "último, el texto descriptivo.")
h3("Principios de diseño visual")
bullet("Contraste: texto claro sobre fondo oscuro y colores de alerta saturados.")
bullet("Alineación y proximidad: la información relacionada de cada especie se agrupa dentro de su tarjeta.")
bullet("Repetición: todas las tarjetas y fichas siguen el mismo patrón, lo que da consistencia.")
bullet("Jerarquía: tamaños y pesos de fuente distintos según la importancia del dato.")

h2("2.2 Diseño de interactividad")
h3("Mapa de navegación")
tabla(["Desde", "Acción", "Hacia / resultado"],
      [["Inicio (galería)", "Pulsar un filtro", "Galería filtrada por tipo o región."],
       ["Inicio (galería)", "Escribir en el buscador", "Galería filtrada en tiempo real."],
       ["Tarjeta", "«Leer más»", "Descripción ampliada en la misma tarjeta."],
       ["Tarjeta", "«Ver detalle» o clic en la imagen", "Ventana de detalle de la especie."],
       ["Tarjeta", "«Escuchar»", "Narración del resumen por voz."],
       ["Ventana de detalle", "«Escuchar descripción completa»", "Narración de toda la ficha."],
       ["Ventana de detalle", "Botón X, clic fuera o tecla Esc", "Regreso a la galería."]])

h3("Storyboard")
tabla(["Pantalla", "Qué ve el usuario", "Qué puede hacer"],
      [["1. Encabezado", "Título, subtítulo y silueta animada de serpiente.", "Leer la introducción y bajar a la galería."],
       ["2. Controles", "Buscador y botones de filtro.", "Buscar o filtrar las especies."],
       ["3. Galería", "Cuadrícula de tarjetas con foto, nombre y etiqueta de peligro.", "Explorar, expandir o abrir una ficha."],
       ["4. Ficha de detalle", "Foto grande e información completa por secciones.", "Leer, escuchar y cerrar."],
       ["5. Pie de página", "Datos de emergencia y créditos.", "Consultar el teléfono de emergencias."]])

h3("Eventos y vínculos")
par("Los eventos se manejan en JavaScript con escuchadores (addEventListener):")
bullet("Clic en filtros y regiones: actualiza la lista mostrada.")
bullet("Escritura en el buscador (evento input): filtra en tiempo real.")
bullet("Clic en «Ver detalle» o en la imagen: abre la ventana modal.")
bullet("Clic en «Escuchar»: inicia o detiene la narración.")
bullet("Tecla Escape y clic fuera del contenido: cierran la ventana.")
bullet("Error de carga de imagen (onerror): sustituye la foto por una de respaldo.")

h2("2.3 Usabilidad")
bullet("Facilidad de uso: las acciones principales están a la vista y se entienden por sus íconos y textos.")
bullet("Consistencia: los mismos colores, íconos y disposición se repiten en toda la aplicación.")
bullet("Feedback: cada interacción tiene una respuesta visible (resaltado del filtro, contador de resultados, cambio del botón de audio, efecto al pasar el cursor).")
par("Estas decisiones se apoyan en heurísticas de usabilidad de Jakob Nielsen, en "
    "especial la visibilidad del estado del sistema, la coherencia y la prevención de "
    "errores.")

# ============================================================
# 3. PRODUCCION DE MEDIOS
# ============================================================
h1("3. Fase de producción de medios")

h2("3.1 Imágenes")
par("Las fotografías de las especies provienen de Wikimedia Commons, en formatos JPG y "
    "PNG. Se seleccionaron buscando un buen encuadre del animal, foco nítido y una "
    "composición donde la serpiente fuera el elemento central. Para optimizar el peso, "
    "no se enlazan las imágenes originales (que pesan varios megabytes) sino una versión "
    "redimensionada a 800 píxeles de ancho mediante la ruta Special:FilePath del "
    "servidor, y se aplica carga diferida (loading=\"lazy\") para que el navegador solo "
    "descargue las imágenes visibles.")
completar("Si el profesor pide imágenes editadas por usted, incluir al menos una imagen propia (por ejemplo, el banner del encabezado o un collage) creada o editada en una herramienta como Photoshop, GIMP o Canva, y describir el proceso aquí.")

h2("3.2 Audio")
par("La narración se genera con la API de síntesis de voz del navegador (Web Speech "
    "API), que convierte el texto de cada ficha en voz en español sin necesidad de "
    "archivos de sonido. Se configuró un orden de preferencia de voces (español de "
    "Costa Rica, luego México y otras variantes), se prioriza una voz femenina cuando "
    "existe y se baja la velocidad a 0.85 para mejorar la comprensión. Esta solución "
    "tiene la ventaja de funcionar para cualquier especie sin grabar audio, aunque la "
    "voz exacta depende del sistema operativo del usuario.")
completar("Si se exige un archivo de audio editado (recorte y limpieza), grabar una narración propia, editarla en Audacity y describir el proceso; puede usarse como locución de bienvenida.")

h2("3.3 Animaciones")
par("Las animaciones son 2D y están hechas con CSS y SVG:")
bullet("Silueta de serpiente en el encabezado cuyo trazo se dibuja progresivamente y luego brilla.")
bullet("Punto que parpadea mientras se reproduce el audio.")
bullet("Transiciones suaves (alrededor de 300 ms) al pasar el cursor por las tarjetas y al abrir o cerrar la ventana de detalle.")
par("Todas las animaciones se desactivan automáticamente si el usuario activa en su "
    "sistema la preferencia de «reducir movimiento», por accesibilidad.")

h2("3.4 Video")
par("El enunciado pide integrar al menos un video con edición básica (cortes y "
    "subtítulos). La aplicación contempla un espacio para incrustar un video educativo "
    "corto sobre las serpientes de Costa Rica y cómo actuar ante una mordedura, con su "
    "pista de subtítulos en español.")
completar("Grabar o editar un video corto (1–2 min) en una herramienta como CapCut, "
          "Shotcut o el editor de video integrado, exportarlo en MP4, agregarle "
          "subtítulos y colocarlo en la aplicación. Indicar aquí el contenido del video "
          "y el proceso de edición. (Puedo añadir el reproductor de video con soporte "
          "de subtítulos a la aplicación cuando tengas el archivo).")

h2("3.5 Elemento avanzado (opcional)")
par("No se incluyó un elemento 3D. Como aproximación, la silueta animada en SVG y los "
    "efectos de profundidad con sombras y degradados aportan sensación de relieve.")

# ============================================================
# 4. DESARROLLO
# ============================================================
h1("4. Fase de desarrollo")

h2("4.1 Implementación")
par("La aplicación está implementada en tecnologías web estándar (HTML, CSS y "
    "JavaScript) dentro de un único archivo, sin frameworks ni librerías externas de "
    "JavaScript. La interfaz no está escrita a mano tarjeta por tarjeta, sino que se "
    "genera de forma dinámica recorriendo los datos y creando los elementos del DOM. "
    "Los eventos del usuario se manejan con escuchadores que actualizan la vista según "
    "el filtro, la búsqueda o la especie seleccionada.")

h2("4.2 Uso de datos")
par("Toda la información de las especies está almacenada en una estructura de datos con "
    "formato JSON (un arreglo de objetos), separada de la lógica de la aplicación. Cada "
    "objeto contiene los campos de una serpiente (nombre, nombre científico, si es "
    "venenosa, regiones, imagen, descripción, hábitat, dieta, comportamiento, veneno, "
    "recomendaciones, conservación y curiosidades). La interfaz se construye a partir de "
    "esos datos, de modo que agregar o modificar una especie solo requiere editar la "
    "estructura, sin tocar el resto del código. Esta organización permitiría, además, "
    "mover los datos a un archivo .json externo y cargarlos con fetch sin cambiar la "
    "lógica.")

h2("4.3 Interactividad")
par("El usuario toma decisiones de forma constante: elige qué tipo de serpientes ver, "
    "por cuál región filtrar, qué término buscar, qué ficha abrir y cuándo escuchar la "
    "narración. Cada una de esas decisiones recibe una retroalimentación inmediata, ya "
    "sea un cambio en la galería, la apertura de una ventana o el inicio de la voz.")

# ============================================================
# 5. EVALUACION
# ============================================================
h1("5. Fase de evaluación")

h2("5.1 Evaluación de usabilidad con usuarios")
par("Se realizó una prueba de usabilidad con dos compañeros, a quienes se les pidió "
    "completar tareas concretas (buscar una especie, distinguir una venenosa de una "
    "inofensiva, abrir una ficha y escuchar la narración) mientras se observaba su "
    "comportamiento.")
tabla(["Participante", "Tarea evaluada", "Hallazgo / problema detectado"],
      [["[Nombre 1]", "Buscar la «Terciopelo»", "[Resultado de la prueba]"],
       ["[Nombre 1]", "Identificar una especie venenosa", "[Resultado de la prueba]"],
       ["[Nombre 2]", "Abrir una ficha y escuchar el audio", "[Resultado de la prueba]"],
       ["[Nombre 2]", "Filtrar por región", "[Resultado de la prueba]"]])
completar("Sustituir los nombres y los resultados por los datos reales de la prueba con sus dos compañeros.")

h2("5.2 Calidad multimedia")
par("Los medios se eligieron para reforzarse entre sí: la imagen identifica la especie, "
    "el color y el ícono comunican el riesgo de un vistazo, el texto profundiza y la voz "
    "permite recibir la información sin leer. El mensaje central (identificar y actuar "
    "con seguridad ante las serpientes) se mantiene coherente en todos los medios.")

h2("5.3 Mejora iterativa")
par("Durante el desarrollo se hicieron ajustes a partir de las pruebas y la revisión:")
bullet("Las primeras imágenes enlazadas fallaban en muchos casos; se cambió el método de carga a una ruta que redimensiona y entrega versiones válidas, y se agregó una imagen de respaldo automática para que nunca quede un espacio en blanco.")
bullet("Se incorporó la carga diferida de imágenes para acelerar la apertura de la página.")
completar("Agregar los cambios que realice después de la prueba con sus compañeros (por ejemplo, ajustes de contraste, tamaño de letra o textos).")

# ============================================================
# ENTREGABLES Y CRITERIOS
# ============================================================
h1("6. Entregables y criterios de evaluación")
h2("Entregables")
numbered("Prototipo / presentación del proyecto.")
numbered("Recursos multimedia utilizados (imágenes, audio, animaciones y video).")
numbered("Aplicación funcional (archivo index.html).")

h2("Relación con los criterios de evaluación")
tabla(["Criterio", "Cómo lo cumple el proyecto"],
      [["Integración de medios", "Combina texto, imágenes, audio (narración por voz) y animaciones en una sola interfaz."],
       ["Diseño centrado en el usuario", "Perfiles, tareas y metas definidos; flujo de navegación claro y modelo de interacción aplicado."],
       ["Interactividad", "Filtros, búsqueda, fichas y narración activados por el usuario, con retroalimentación inmediata."],
       ["Calidad técnica", "Código ordenado, datos en formato JSON, diseño responsivo y accesible por teclado."],
       ["Creatividad", "Estética de guía de campo y museo, con identidad visual propia."],
       ["Usabilidad", "Consistencia, feedback y facilidad de uso comprobadas con usuarios."]])

# ============================================================
# CONCLUSION Y REFERENCIAS
# ============================================================
h1("7. Conclusiones")
par("El proyecto integra los contenidos del curso en una aplicación funcional que une "
    "diseño, producción y desarrollo multimedia. Más allá de lo técnico, atiende una "
    "necesidad real del país: ofrecer información clara sobre las serpientes para "
    "proteger tanto a las personas como a los animales. Las principales áreas de mejora "
    "pendientes son la inclusión del video editado con subtítulos y la incorporación de "
    "los resultados de la prueba de usabilidad con los compañeros.")

h1("8. Referencias")
par("Sistema Nacional de Áreas de Conservación (SINAC). Información sobre fauna de Costa Rica.")
par("Instituto Nacional de Biodiversidad (INBio). Bases de datos de biodiversidad.")
par("Wikimedia Commons. Repositorio de imágenes de libre uso.")
par("Bibliografía general sobre serpientes neotropicales.")
completar("Agregar las referencias en el formato que pida el profesor (APA u otro), incluyendo el material del curso citado.")

doc.save(r"C:\Users\Jurguen\Desktop\Proyecto Multimedios Serpientes\Practica Integradora - Serpientes de Costa Rica.docx")
print("Documento generado correctamente.")
