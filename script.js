document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const sections = document.querySelectorAll('main section');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    document.querySelectorAll('.nav-links a, .btn-primary').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);

            sections.forEach(section => {
                section.style.display = section.id === targetId ? 'block' : 'none';
            });

            navLinks.classList.remove('show');
        });
    });

    sections.forEach(section => {
        section.style.display = section.id === 'home' ? 'block' : 'none';
    });


    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();

        if (!nombre || !email || !telefono) {
            alert('Por favor completa todos los campos obligatorios.');
            return;
        }

        alert('¡Registro exitoso! Nos pondremos en contacto contigo pronto.');
        this.reset();
    });


    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('contactForm');

        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Evita recargar la página
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefono = document.getElementById('telefono').value.trim();

            if (!nombre || !email || !telefono) {
                alert('Por favor completa todos los campos obligatorios.');
                return;
            }

            alert(`¡Registro exitoso!\nNombre: ${nombre}\nCorreo: ${email}\nTeléfono: ${telefono}`);
            form.reset();
        });
    });


});
