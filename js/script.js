document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================
    // CARRUSEL AUTOMÁTICO (index.html)
    // =========================================

    const slides = document.querySelectorAll('.carrusel-slide');
    if (slides.length > 0) {
        const totalSlides = slides.length;
        let currentIndex = 0;

        function showSlide(index) {
            slides.forEach(slide => {
                slide.style.opacity = '0';
                slide.style.zIndex = '1';
            });

            slides[currentIndex].style.opacity = '1';
            slides[currentIndex].style.zIndex = '2';
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % totalSlides;
            showSlide(currentIndex);
        }

        showSlide(currentIndex);

        setInterval(nextSlide, 3000); 
    }

    // =========================================
    // FORMULARIO DE CONTACTO Y LISTA (contacto.html)
    // =========================================
    
    // Estos elementos deben existir en contacto.html
    const form = document.getElementById('contacto-form');
    const listaContactosUL = document.getElementById('lista-contactos');
    const btnLimpiar = document.getElementById('limpiar-lista');
    
    function obtenerContactos() {
        // Devuelve el array de contactos o un array vacío si no existe
        const contactosJSON = localStorage.getItem('listaContactos');
        return contactosJSON ? JSON.parse(contactosJSON) : [];
    }
    
    function guardarContactos(contactos) {
        // Guarda el array completo serializado en JSON
        localStorage.setItem('listaContactos', JSON.stringify(contactos));
    }

    function renderizarLista() {
        if (!listaContactosUL) return; // Evita error si no estamos en contacto.html
        
        const contactos = obtenerContactos();
        listaContactosUL.innerHTML = '';
        
        if (contactos.length === 0) {
            listaContactosUL.innerHTML = '<li style="list-style: none; color: gray;">No hay contactos guardados aún.</li>';
            return;
        }

        contactos.forEach((contacto, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <hr>
                <strong>Contacto #${index + 1}</strong>
                <ul>
                    <li>Nombre: ${contacto.nombre}</li>
                    <li>Email: ${contacto.email}</li>
                    <li>Asunto: ${contacto.asunto}</li>
                    <li style="font-size: 0.8em; color: #777;">Enviado: ${contacto.fechaEnvio}</li>
                </ul>
            `;
            listaContactosUL.appendChild(li);
        });
    }

    if (form) {
        // Listener para el envío del formulario
        form.addEventListener('submit', (evento) => {
            evento.preventDefault(); 

            // Crea el nuevo objeto de contacto
            const nuevoContacto = {
                nombre: document.getElementById('nombre').value,
                email: document.getElementById('email').value,
                telefono: document.getElementById('telefono').value,
                asunto: document.getElementById('asunto').value,
                mensaje: document.getElementById('mensaje').value,
                fechaEnvio: new Date().toLocaleTimeString()
            };
            
            // Carga, añade y guarda la lista completa
            const contactosActuales = obtenerContactos();
            contactosActuales.push(nuevoContacto);
            guardarContactos(contactosActuales);

            renderizarLista();
            alert('¡Mensaje enviado y datos agregados a la lista!');
            form.reset(); 
        });

        // Listener para el botón Limpiar Lista
        if (btnLimpiar) {
            btnLimpiar.addEventListener('click', () => {
                if (confirm('¿Estás seguro de que deseas borrar toda la lista de contactos?')) {
                    localStorage.removeItem('listaContactos');
                    renderizarLista();
                    alert('Lista de contactos borrada.');
                }
            });
        }
        
        // Carga y muestra la lista al iniciar la página
        renderizarLista();
    }
});