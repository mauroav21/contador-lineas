# 🔢 Contador de Líneas Web

## Descripción

**Contador de Líneas** es una aplicación web interactiva que permite contar rápidamente el número de líneas en uno o múltiples archivos de texto. Esta herramienta es útil para analizar archivos de código fuente, documentos de texto y otros tipos de archivos basados en texto.

## Características

- ✅ Selecciona **uno o varios archivos** simultáneamente
- ✅ Cuenta líneas de forma precisa usando expresiones regulares
- ✅ Soporta múltiples tipos de archivo: `.txt`, `.py`, `.js`, `.html`, `.css`
- ✅ Interfaz limpia y responsiva
- ✅ Manejo de errores integrado
- ✅ Resultados mostrados en tiempo real
- ✅ Botón inteligente que se habilita/deshabilita según sea necesario

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica de la página
- **CSS3**: Estilos modernos y diseño responsivo
- **JavaScript**: Lógica de procesamiento de archivos

## Estructura del Proyecto

```
contador-lineas/
├── index.html      # Página principal
├── styles.css      # Estilos de la aplicación
├── script.js       # Lógica JavaScript
└── README.MD       # Este archivo
```

## Archivos del Proyecto

### `index.html`
Contiene la estructura HTML de la aplicación:
- Un contenedor principal con título descriptivo
- Input para seleccionar archivos (múltiples, con filtro de tipos)
- Botón para iniciar el conteo
- Div para mostrar los resultados

### `styles.css`
Define los estilos visuales:
- Diseño centrado y responsivo
- Colores profesionales (azul para títulos, verde para botones)
- Efectos hover en botones
- Estilos para mensajes de error
- Sombras y bordes redondeados para mejor apariencia

### `script.js`
Implementa la lógica principal:
- **Evento `DOMContentLoaded`**: Inicializa la aplicación cuando carga el DOM
- **Evento `change` del input**: Habilita/deshabilita el botón según archivos seleccionados
- **Evento `click` del botón**: Procesa los archivos seleccionados
- **FileReader API**: Lee los archivos como texto
- **Expresión Regular**: Cuenta saltos de línea (soporta `\r\n`, `\n`, `\r`)

## Cómo Funciona

1. **Selección de archivos**: El usuario hace clic en el input de archivo y selecciona uno o varios archivos
2. **Activación del botón**: El botón se habilita automáticamente cuando hay archivos seleccionados
3. **Procesamiento**: Al hacer clic en el botón, la aplicación:
   - Lee cada archivo utilizando la API FileReader
   - Cuenta las líneas usando una expresión regular robusta
   - Muestra el resultado para cada archivo
4. **Mostrar resultados**: Los resultados se muestran en tiempo real bajo el título "Resultados:"

## Método de Conteo de Líneas

El código utiliza una expresión regular para contar de forma robusta:

```javascript
numLines = (content.match(/(\r\n|\n|\r)/g) || []).length + 1;
```

**Explicación:**
- Detecta tres tipos de saltos de línea: `\r\n` (Windows), `\n` (Unix/Linux), `\r` (Mac antiguo)
- Suma 1 al total de saltos de línea (porque la primera línea no tiene salto antes)
- Maneja archivos vacíos con el operador `|| []`

## Uso

1. Abre `index.html` en tu navegador
2. Haz clic en el campo de entrada para seleccionar archivos
3. Selecciona uno o varios archivos (puedes usar Ctrl+Click para múltiples)
4. Haz clic en el botón "Contar Líneas de Archivos Seleccionados"
5. Los resultados aparecerán inmediatamente debajo

## Ejemplos de Salida

```
Resultados:
El archivo 'documento.txt' tiene 42 líneas.
El archivo 'script.py' tiene 150 líneas.
El archivo 'estilos.css' tiene 78 líneas.
```

## Manejo de Errores

La aplicación incluye validación para:
- ✓ Verificar que hay al menos un archivo seleccionado
- ✓ Capturar errores durante la lectura de archivos
- ✓ Mostrar mensajes de error claros en la interfaz

## Casos de Uso

- 📊 Análisis rápido de tamaño de archivos de código
- 📝 Verificación de estructura de documentos
- 🔍 Auditoría de cantidad de líneas en proyectos
- 📋 Estadísticas de archivos de configuración

## Compatibilidad

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Navegadores móviles modernos

**Requisito:** Navegadores que soporten:
- FileReader API
- Expresiones regulares en JavaScript
- CSS Flexbox

## Notas Técnicas

- La aplicación funciona completamente en el cliente (no requiere servidor)
- Los archivos no se envían a ningún servidor
- Los datos se procesan localmente en el navegador
- Compatible con archivos de cualquier tamaño


## Autor

Proyecto desarrollado como parte del curso de Autómatas (TecNM - Semestre 9)
Powered by MAURO.AV

---

**Versión:** 1.0  
**Última actualización:** Diciembre 2025
