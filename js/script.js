// Contact Form Submission
document.querySelector('form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value;
    const email = document.getElementById('email')?.value;
    const message = document.getElementById('message')?.value;

    if (name && email && message) {
        alert('Thank you for your message! We will get back to you soon.');
        // In a real app, send form data to a server or service like Formspree
        e.target.reset();
    } else {
        alert('Please fill out all fields.');
    }
});

// Gallery Image Zoom Effect
document.querySelectorAll('.gallery-grid img').forEach(img => {
    img.addEventListener('click', () => {
        img.classList.toggle('zoomed');
    });
});