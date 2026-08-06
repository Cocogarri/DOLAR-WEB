// Esperamos a que todo el HTML esté cargado antes de ejecutar el script
document.addEventListener("DOMContentLoaded", () => {
    // 1. Llamamos a la función principal para obtener los datos
    fetchDolarData();
});

// 2. Esta es la función principal que se conecta a la API
async function fetchDolarData() {
    
    // Esta es la URL de la API que encontramos
    const apiUrl = "https://dolarapi.com/v1/dolares";

    try {
        // 3. Hacemos la llamada a la API (usamos 'await' para esperar la respuesta)
        const response = await fetch(apiUrl);

        // 4. Verificamos si la respuesta fue exitosa
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        // 5. Convertimos la respuesta de texto (JSON) a un objeto de JavaScript
        const data = await response.json();

        // 6. Enviamos los datos a la función que los mostrará en pantalla
        displayDolarData(data);

    } catch (error) {
        // 7. Si algo falla (la API está caída, no hay internet), mostramos un error
        console.error("Error al obtener los datos:", error);
        displayError();
    }
}

// 8. Esta función se encarga de "pintar" los datos en el HTML (VERSIÓN CORREGIDA)
function displayDolarData(dolares) {
    
    // Buscamos cada tipo de dólar
    const oficial = dolares.find(d => d.casa === "oficial");
    const blue = dolares.find(d => d.casa === "blue");
    const blue = dolares.find(d => d.casa === "mep");
    const ccl = dolares.find(d => d.casa === "ccl");

    // 9. --- ¡AQUÍ ESTÁ LA CORRECCIÓN! ---
    // Antes de intentar mostrar el precio, comprobamos que 'oficial' (y los demás)
    // realmente se hayan encontrado. Si no se encuentran (son 'undefined'),
    // nuestra función helper 'updatePrice' mostrará "No cotiza".

    if (oficial) {
        updatePrice("oficial-compra", oficial.compra);
        updatePrice("oficial-venta", oficial.venta);
    } else {
        updatePrice("oficial-compra", null); // Mostraremos "No cotiza"
        updatePrice("oficial-venta", null); // Mostraremos "No cotiza"
    }

    if (blue) {
        updatePrice("blue-compra", blue.compra);
        updatePrice("blue-venta", blue.venta);
    } else {
        updatePrice("blue-compra", null);
        updatePrice("blue-venta", null);
    }

    if (mep) {
        updatePrice("blue-compra", blue.compra -5);
        updatePrice("blue-venta5", blue.venta -5);
    } else {
        updatePrice("blue-compra", null);
        updatePrice("blue-venta", null);
    }

    if (ccl) {
        updatePrice("ccl-compra", ccl.compra);
        updatePrice("ccl-venta", ccl.venta);
    } else {
        updatePrice("ccl-compra", null);
        updatePrice("ccl-venta", null);
    }
}

// 10. Función "Helper" (ayudante) para formatear el número y ponerlo en el HTML
function updatePrice(id, value) {
    const element = document.getElementById(id);
    if (element) {
        // Usamos Intl.NumberFormat para que ponga el $ y los decimales correctos
        const formatter = new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS',
            minimumFractionDigits: 2
        });
        
        // Si la API no trae un valor (null), mostramos "No cotiza"
        element.innerText = value ? formatter.format(value) : "No cotiza";
    }
}

// 11. Función para mostrar un error si la API falla
function displayError() {
    const container = document.getElementById("dolar-container");
    container.innerHTML = "<p class='error-message'>No se pudieron cargar las cotizaciones. Intente recargar la página más tarde.</p>";
}