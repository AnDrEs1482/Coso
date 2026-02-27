// whatsapp.js
// Override the existing comprar() function defined inline in index.html
// so that the "Comprar Ahora" button redirects the user to WhatsApp

function comprar() {
    // Ensure the carrito array exists and has items
    if (!Array.isArray(carrito) || carrito.length === 0) return;

    // Build a message with the cart contents
    const total = carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0);
    let message = `Hola, quisiera realizar un pedido:\n`;
    carrito.forEach(p => {
        message += `- ${p.nombre} x${p.cantidad}: $${(p.precio * p.cantidad).toFixed(2)}\n`;
    });
    message += `Total: $${total.toFixed(2)}`;

    const encoded = encodeURIComponent(message);

    // Phone number to send the message to (use international format without +)
    // Replace "50320000000" with the real number if needed.
    const phone = '50320000000';

    // Redirect to WhatsApp web/mobile
    window.location.href = `https://api.whatsapp.com/send?phone=${phone}&text=${encoded}`;
}

// Optionally, you could also attach the function as an event listener:
// document.getElementById('btn-comprar').addEventListener('click', comprar);
