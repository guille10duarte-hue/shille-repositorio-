const form = document.getElementById('contact-form');
const responseText = document.getElementById('form-response');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email) {
    responseText.textContent = 'Por favor completa tu nombre y correo.';
    return;
  }

  responseText.textContent = `¡Gracias, ${name}! Tu mensaje ha sido recibido.`;
  form.reset();
});

const buttons = document.querySelectorAll('.button');
buttons.forEach((button) => {
  button.addEventListener('mouseover', () => {
    button.style.filter = 'brightness(1.1)';
  });
  button.addEventListener('mouseout', () => {
    button.style.filter = 'none';
  });
});
