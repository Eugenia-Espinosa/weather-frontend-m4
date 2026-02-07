# 📚 Trabajo final modulos 2 - 3 - 4

## Descripción 📋
Página responsiva que nos entregue información del clima
Módulo 2 – App de Clima (Frontend)
Módulo 3 – App de Clima (Interfaz y Estilos)
Módulo 4 – App de Clima (Lógica y Estadísticas en JavaScript)




Módulo 2
Desarrollar la primera versión (MVP) del frontend de una aplicación de clima, aplicando HTML5
semántico, Bootstrap para estilos y diseño responsivo, y JavaScript básico para la interacción.
El trabajo se versiona en Git/GitHub e incluye un README descriptivo.
Darle la temática que quieras (clima galáctico, ciudades icónicas, o tu
región). 

Módulo 3
Aplicar metodologías de organización de estilos, preprocesamiento con SASS y el modelo de cajas para construir un
layout más claro, mantenible y responsivo.
Mejorar la experiencia visual y la calidad del CSS. 
Mantener la temática, tener en cuenta que posteriormente deberás conectar la aplicación con una API.

Módulo 4
Reforzar los fundamentos de programación en JavaScript implementando la lógica interna de la App
de Clima: modelar los datos de clima de los lugares en estructuras de datos, recorrerlos con ciclos,
aplicar condicionales y funciones para calcular estadísticas semanales y actualizar el DOM.
El foco de esta iteración es la lógica y el manejo de datos, no el diseño visual. Mantén la temática
que elegiste (playas, montañas, planetas, rutas de trekking, regiones fantásticas, etc.), pero ahora
concéntrate en que el comportamiento de la app esté bien resuelto en JavaScript, preparando el
proyecto para futuras funcionalidades como alertas y conexión a una API de clima.

2) Alcance (MVP)

Módulo 2


Páginas mínimas:

• Inicio (Home): grilla de localidades (mínimo 10) presentadas como cards de Bootstrap que muestran clima actual (icono, temperatura, estado).
• Detalle de localidad: vista con datos ampliados de la ciudad seleccionada (temperatura, humedad, viento) y pronóstico de la semana actual (lista o cards por día).

Navegación:
• Navbar con enlaces a Home, Detalle (cuando corresponda) y (opcional) Acerca de.
• Footer con información básica del proyecto.

Módulo 3

Rediseñar la interfaz:

• Que tenga una estructura clara (header/nav, contenido principal, footer).
• Organice las cards de lugares en un layout responsivo y ordenado.
• Utilice una guía de estilos mínima (colores, tipografía, tamaños) aplicada de forma consistente.

Módulo 4
Se mantiene la estructura base del proyecto:
• Inicio (Home): listado de lugares con clima actual.
• Detalle de lugar: información ampliada del lugar seleccionado.
En esta entrega se agrega un foco claro en datos y cálculos:
• Los datos de clima dejan de estar “quemados” en el HTML y pasan a estar definidos en un
archivo JS como un arreglo de objetos.
En la vista de detalle de cada lugar se añade una sección “Estadísticas de la semana” que
muestre, al menos:
• Temperatura mínima, máxima y promedio de la semana.
• Cantidad de días por tipo de clima (ej.: cuántos días soleados, nublados, lluviosos), puede
cambiar según tu implementación.
• Un pequeño resumen textual, por ejemplo:
o “Semana mayormente soleada.”
o “Semana fría con varias lluvias.”

3) Requisitos funcionales mínimos

Módulo 2

• Listado de ≥10 localidades en Home con cards informativas.
• Al seleccionar una localidad, navegar a Detalle y mostrar el pronóstico semanal.
• Responsive: se debe ver bien en móvil (≤420 px) y escritorio (≥1024 px).
• Interacciones básicas con JS (click en card/botón para ver detalle).

Módulo 3

• Incluir un header o navbar consistente (con el nombre de la app y enlaces principales).
• Incluir un footer con información básica del proyecto (autor, año, breve descripción).
• Organizar el contenido principal en secciones reconocibles (por ejemplo, zona de búsqueda, zona de resultados).

• Responsividad:
• En pantallas pequeñas (≤ 420 px): las cards de lugares se muestran apiladas en una sola columna.
• En pantallas grandes (≥ 1024 px): se muestran varias cards por fila, con espaciado y alineación coherentes.

Móldulo 4

Home debe mostrar ≥ 5 lugares (pueden ser los mismos del módulo anterior o nuevos), con su
clima actual.
• Al seleccionar un lugar (click en card/botón/enlace), se debe mostrar la vista de detalle
correspondiente.
• En la vista de detalle se debe visualizar:
o El pronóstico diario (lista o cards con día, min, max, estado).
o La sección “Estadísticas de la semana” con:
 Mínimo, máximo y promedio de temperatura de la semana.
 Cantidad de días por tipo de clima (al menos 2 tipos: por ejemplo, “soleado” y
“lluvioso”).
 Un mensaje de resumen generado a partir de esos datos.

• El cálculo de estadísticas debe hacerse en JavaScript a partir del arreglo pronosticoSemanal
de cada lugar (no se permite escribir los resultados “a mano” en el HTML).

5) Requisitos técnicos

Módulo 2

• HTML5 semántico (header, nav, main, section, article, footer).
• Bootstrap:
• Grid (contenedores, filas, columnas) y utilidades (espaciados, tipografía, display).
• Componentes: navbar, card, badge/list-group/button según diseño.
• Inclusión por CDN (CSS y JS de Bootstrap).
• Git/GitHub: repo público weather-frontend-m2, mínimo 3 commit con mensaje descriptivos.

Módulo 3

• Aplicar una metodología para la organización de estilos, recomendadamente BEM.
• Crear una estructura básica de SASS

Módulo 4
Modelado de datos
• Definir en JavaScript un arreglo de lugares (lugares), donde cada lugar sea un objeto con al
menos:
o id, nombre, tempActual, estadoActual.
o pronosticoSemanal: arreglo de objetos con dia, min, max y estado.
• No se permite obtener datos desde una API aún; todo el pronóstico debe estar definido en el
código JS.
Variables, condicionales, ciclos y funciones
• Utilizar variables y constantes para guardar datos intermedios (suma de temperaturas,
contadores, etc.).
• Utilizar ciclos (for, while o similar) para recorrer el pronóstico semanal y:
o Calcular mínimo, máximo y promedio.
o Contar cuántos días hay de cada tipo de clima.
• Utilizar condicionales (if, else if, else) para:
o Evaluar estados del tiempo (ej.: si hay más días soleados que nublados → “Semana
mayormente soleada”).
o Generar el resumen textual de la semana.
• Definir al menos dos funciones:
o Una función para buscar y obtener el objeto lugar a partir de un id o nombre.
o Una función para calcular estadísticas a partir del pronosticoSemanal de un lugar y
devolver un objeto con los resultados.

## Pre-requisitos ⚙️
Antes de comenzar, debe tener:

Una cuenta en github:
- [Github](https://github.com/) 

Instalar preprocesador Sass


Enlace Github:
- https://github.com/Eugenia-Espinosa/weather-frontend-m2

## Comenzando 🚀
Para iniciar el proyecto localmente:

Tener istalado Visua Studio Code


## Despliegue en Producción 📦
https://eugenia-espinosa.github.io/weather-frontend-m2/

Esto creará la carpeta `.output/`, que contiene los archivos optimizados listos para ser servidos en un entorno de producción.

## Tecnologías Utilizadas 🛠️
- HTML
- Css
- Java Script
- Jquery
- Boostrap 5
- Preprocesador Sass

## Autores ✒️
- **Eugenia Carolina Espinosa Ramos** ❤️

---
