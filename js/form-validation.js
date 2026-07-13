const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name')?.value.trim() || '';
    const email = document.getElementById('email')?.value.trim() || '';
    const phone = document.getElementById('phone')?.value.trim() || '';
    const subject = document.getElementById('subject')?.value.trim() || '';
    const message = document.getElementById('message')?.value.trim() || '';

    if (!name || !email || !phone || !subject || !message) {
      formMessage.textContent = 'Please fill in all fields.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      return;
    }

    if (phone.length < 10) {
      formMessage.textContent = 'Phone number must be at least 10 digits.';
      return;
    }

    formMessage.textContent = 'Thank you! Your message has been received.';
    contactForm.reset();
  });
}

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = newsletterForm.querySelector('input');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!input?.value.trim() || !emailPattern.test(input.value.trim())) {
      alert('Please enter a valid email address.');
      return;
    }
    alert('Thank you for subscribing!');
    newsletterForm.reset();
  });
}
