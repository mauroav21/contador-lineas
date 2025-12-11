document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const countButton = document.getElementById('countButton');
    const resultsDiv = document.getElementById('results');

    fileInput.addEventListener('change', () => {
        countButton.disabled = fileInput.files.length === 0;
        resultsDiv.innerHTML = ''; 
    });

    countButton.addEventListener('click', () => {
        const files = fileInput.files;
        if (files.length === 0) {
            resultsDiv.innerHTML = '<p class="error">Debes seleccionar al menos un archivo.</p>';
            return;
        }

        resultsDiv.innerHTML = '<h2>Resultados:</h2>';
        countButton.disabled = true;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const reader = new FileReader();

            reader.onload = (event) => {
                const content = event.target.result;
                let numLines = 0;
                
                if (content.length > 0) {
                    numLines = (content.match(/(\r\n|\n|\r)/g) || []).length + 1;
                }
                
                const resultItem = document.createElement('div');
                resultItem.classList.add('result-item');
                resultItem.innerHTML = `El archivo '<strong>${file.name}</strong>' tiene <strong>${numLines}</strong> líneas.`;
                resultsDiv.appendChild(resultItem);

                if (i === files.length - 1) {
                    countButton.disabled = false;
                }
            };

            reader.onerror = () => {
                const errorItem = document.createElement('p');
                errorItem.classList.add('error');
                errorItem.textContent = `Error al leer el archivo: ${file.name}`;
                resultsDiv.appendChild(errorItem);
            };

            reader.readAsText(file);
        }
    });
});
