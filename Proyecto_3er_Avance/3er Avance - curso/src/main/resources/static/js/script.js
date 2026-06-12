/* ====================================================================
   Capilla María Maestra de Reconciliación — JavaScript
   Funcionalidades: Navbar scroll, validación de formulario,
   animaciones de scroll, botón volver arriba, navegación activa.
===================================================================== */

document.addEventListener('DOMContentLoaded', function () {

    /* ===== REFERENCIAS AL DOM ===== */
    const navbar         = document.getElementById('mainNavbar');
    const navLinks       = document.querySelectorAll('.navbar-nav .nav-link');
    const sections       = document.querySelectorAll('section[id]');
    const formContacto   = document.getElementById('formContacto');
    const mensajeExito   = document.getElementById('mensajeExito');
    const btnScrollTop   = document.getElementById('btnScrollTop');
    const navbarCollapse = document.getElementById('navbarContent');


    /* =================================================================
       1. NAVBAR — Efecto al hacer scroll (agrega clase "scrolled")
    ================================================================= */
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Ejecutar al cargar


    /* =================================================================
       2. NAVEGACIÓN ACTIVA — Resalta el enlace según la sección visible
    ================================================================= */
    function updateActiveNav() {
        let currentSection = '';

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');

            if (href === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);


    /* =================================================================
       3. CERRAR MENÚ HAMBURGUESA AL HACER CLIC EN UN ENLACE (móvil)
    ================================================================= */
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            }
        });
    });


    /* =================================================================
       4. VALIDACIÓN DEL FORMULARIO DE CONTACTO
    ================================================================= */
    if (formContacto) {
        formContacto.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            // Verificar campos obligatorios
            if (formContacto.checkValidity()) {
                // Obtener datos del formulario
                const nombres = document.getElementById('inputNombres').value.trim();
                const apellidos = document.getElementById('inputApellidos').value.trim();
                const correo = document.getElementById('inputCorreo').value.trim();
                const telefono = document.getElementById('inputTelefono').value.trim();
                const motivoSelect = document.getElementById('selectMotivo');
                const motivoText = motivoSelect.options[motivoSelect.selectedIndex].text;
                const mensaje = document.getElementById('textMensaje').value.trim();

                // Preparar datos para enviar por Fetch API
                const data = {
                    nombres: nombres,
                    apellidos: apellidos,
                    correo: correo,
                    telefono: telefono,
                    motivo: motivoSelect.value,
                    mensaje: mensaje
                };

                // Enviar datos al backend (Spring Boot API)
                fetch('/api/mensajes', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                })
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Error al enviar el mensaje');
                    }
                    return response.json();
                })
                .then(result => {
                    // Simulación de envío exitoso
                    formContacto.classList.remove('was-validated');
                    formContacto.reset();

                    // Mostrar mensaje de éxito
                    mensajeExito.classList.remove('d-none');
                    mensajeExito.classList.remove('alert-danger');
                    mensajeExito.classList.add('alert-success');
                    mensajeExito.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i><strong>¡Mensaje enviado!</strong> Nos pondremos en contacto contigo pronto. Dios te bendiga.';
                    mensajeExito.scrollIntoView({ behavior: 'smooth', block: 'center' });

                    // Ocultar mensaje después de 5 segundos
                    setTimeout(function () {
                        mensajeExito.classList.add('d-none');
                    }, 5000);
                })
                .catch(error => {
                    console.error('Error:', error);
                    mensajeExito.classList.remove('d-none');
                    mensajeExito.classList.remove('alert-success');
                    mensajeExito.classList.add('alert-danger');
                    mensajeExito.innerHTML = '<i class="bi bi-x-circle-fill me-2"></i><strong>Error:</strong> No se pudo enviar el mensaje. Inténtelo más tarde.';
                });

            } else {
                // Activar estilos de validación de Bootstrap
                formContacto.classList.add('was-validated');
            }
        });
    }


    /* =================================================================
       5. BOTÓN "VOLVER ARRIBA"
    ================================================================= */
    function handleScrollTopVisibility() {
        if (window.scrollY > 500) {
            btnScrollTop.classList.add('visible');
        } else {
            btnScrollTop.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleScrollTopVisibility);

    if (btnScrollTop) {
        btnScrollTop.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* =================================================================
       6. ANIMACIONES AL HACER SCROLL (Intersection Observer)
    ================================================================= */
    const animatedElements = document.querySelectorAll(
        '.sacramento-card, .info-card, .table-card, .galeria-card, ' +
        '.form-card, .contacto-info-card, .about-image-wrapper, .pilares-list'
    );

    // Agregar clase base a cada elemento
    animatedElements.forEach(function (el) {
        el.classList.add('animate-on-scroll');
    });

    // Configurar Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Solo animar una vez
            }
        });
    }, observerOptions);

    // Observar cada elemento
    animatedElements.forEach(function (el) {
        observer.observe(el);
    });


    /* =================================================================
       7. EFECTO PARALLAX SUAVE EN EL HERO (opcional, sutil) - DESHABILITADO
    ================================================================= */
    /*
    const heroSection = document.getElementById('hero');

    function handleParallax() {
        if (heroSection && window.innerWidth > 768) {
            const scrolled = window.scrollY;
            const rate = scrolled * 0.3;
            heroSection.style.backgroundPositionY = rate + 'px';
        }
    }

    window.addEventListener('scroll', handleParallax);
    */


    /* =================================================================
       8. SMOOTH SCROLL PARA TODOS LOS ENLACES INTERNOS
    ================================================================= */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    const navbarHeight = navbar.offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

});
