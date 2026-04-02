import './style.css';

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const form = document.getElementById('booking-form');
const submitBtn = document.getElementById('submit-btn');

if (form && submitBtn) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const originalText = submitBtn.textContent;
    const originalClassName = submitBtn.className;
    submitBtn.textContent = 'Sent Successfully!';
    submitBtn.classList.add('submit-success');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.className = originalClassName;
      submitBtn.disabled = false;
      form.reset();
    }, 3000);
  });
}
