// Solución del Bug Fix #401
function calcularImpuestos(payload) {
    // Añadimos la condición de guardia (guard clause) para evitar el NullPointerException
    if (!payload || payload.items.length === 0) {
        console.error("Payload vacío o inválido. Devolviendo 400.");
        return { status: 400, message: "Carrito vacío." }; 
    }
    // ... Lógica de cálculo normal
}
