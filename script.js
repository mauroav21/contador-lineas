document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const countButton = document.getElementById('countButton');
    const resultsDiv = document.getElementById('results');

    // Habilitar/Deshabilitar el botón según si hay archivos seleccionados
    fileInput.addEventListener('change', () => {
        countButton.disabled = fileInput.files.length === 0;
        // Limpiar resultados anteriores cuando se selecciona un nuevo archivo
        resultsDiv.innerHTML = ''; 
    });

    // Función principal para contar líneas
    countButton.addEventListener('click', () => {
        const files = fileInput.files;
        if (files.length === 0) {
            resultsDiv.innerHTML = '<p class="error">Debes seleccionar al menos un archivo.</p>';
            return;
        }

        resultsDiv.innerHTML = '<h2>Resultados:</h2>';
        countButton.disabled = true; // Deshabilitar mientras se procesa

        // Iterar sobre cada archivo seleccionado
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const reader = new FileReader();

            // Configurar el lector para cuando termine de cargar el archivo
            reader.onload = (event) => {
                const content = event.target.result;
                let numLines = 0;
                
                // Contar las líneas: usa split('\n') para dividir por saltos de línea.
                // El -1 es porque un archivo con N líneas tendrá N-1 o N saltos de línea, 
                // pero .split() dará N+1 o N elementos. 
                // Usar un regex o método más robusto es mejor, pero .split('\n').length es 
                // la forma más sencilla y común para fines de conteo simple.
                // Una línea vacía también cuenta como línea.
                
                // Opción simple: cuenta los saltos de línea (\n) + 1 para el final. 
                // Puede fallar si el archivo está perfectamente formado sin \n al final.
                // numLines = content.split('\n').length; 
                
                // Opción más robusta: Usa una expresión regular para contar los saltos de línea (incluyendo CR/LF).
                // Luego se añade 1 para contar la primera línea. Si el archivo está vacío, el match será null.
                if (content.length > 0) {
                    numLines = (content.match(/(\r\n|\n|\r)/g) || []).length + 1;
                }
                
                // Crear y mostrar el resultado
                const resultItem = document.createElement('div');
                resultItem.classList.add('result-item');
                resultItem.innerHTML = `El archivo '<strong>${file.name}</strong>' tiene <strong>${numLines}</strong> líneas.`;
                resultsDiv.appendChild(resultItem);

                // Si es el último archivo, re-habilitar el botón
                if (i === files.length - 1) {
                    countButton.disabled = false;
                }
            };

            // Manejar errores de lectura
            reader.onerror = () => {
                const errorItem = document.createElement('p');
                errorItem.classList.add('error');
                errorItem.textContent = `Error al leer el archivo: ${file.name}`;
                resultsDiv.appendChild(errorItem);
            };

            // Iniciar la lectura del archivo como texto
            reader.readAsText(file);
        }
    });
});