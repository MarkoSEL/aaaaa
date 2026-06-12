document.addEventListener('DOMContentLoaded', function () {
    
    // Variables globales
    let mensajesGlobal = [];
    const tbody = document.getElementById('tablaMensajes');
    const inputBuscar = document.getElementById('inputBuscar');
    const selectFiltroEstado = document.getElementById('selectFiltroEstado');
    const btnActualizar = document.getElementById('btnActualizar');

    // Cargar datos al iniciar
    cargarMensajes();

    // Eventos
    inputBuscar.addEventListener('input', renderTabla);
    selectFiltroEstado.addEventListener('change', renderTabla);
    btnActualizar.addEventListener('click', cargarMensajes);

    // Función para obtener datos del servidor
    function cargarMensajes() {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Cargando mensajes...</td></tr>';
        
        fetch('/api/mensajes')
            .then(response => {
                if (!response.ok) throw new Error('Error en la red');
                return response.json();
            })
            .then(data => {
                mensajesGlobal = data;
                actualizarKPIs();
                renderTabla();
            })
            .catch(error => {
                console.error("Error cargando mensajes:", error);
                tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Error al cargar los datos.</td></tr>';
            });
    }

    // Función para renderizar la tabla con filtros dinámicos (DOM Manipulation)
    function renderTabla() {
        tbody.innerHTML = '';
        
        const terminoBusqueda = inputBuscar.value.toLowerCase();
        const filtroEstado = selectFiltroEstado.value;

        const mensajesFiltrados = mensajesGlobal.filter(msg => {
            const coincideTexto = msg.nombres.toLowerCase().includes(terminoBusqueda) || 
                                  msg.apellidos.toLowerCase().includes(terminoBusqueda);
            const coincideEstado = filtroEstado === 'Todos' || msg.estado === filtroEstado;
            return coincideTexto && coincideEstado;
        });

        if (mensajesFiltrados.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No se encontraron resultados</td></tr>';
            return;
        }

        mensajesFiltrados.forEach(msg => {
            const tr = document.createElement('tr');
            
            // Formatear fecha
            let fechaTexto = 'N/A';
            if(msg.fechaCreacion) {
                const f = new Date(msg.fechaCreacion);
                fechaTexto = f.toLocaleDateString() + ' ' + f.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            }

            // Badge estado
            const badgeClase = msg.estado === 'Atendido' ? 'bg-success' : 'bg-warning text-dark';

            tr.innerHTML = `
                <td>${msg.id}</td>
                <td>${fechaTexto}</td>
                <td><strong>${msg.nombres} ${msg.apellidos}</strong></td>
                <td>${msg.motivo}</td>
                <td><span class="badge ${badgeClase}">${msg.estado}</span></td>
                <td>
                    <button class="btn btn-sm btn-info text-white me-1" onclick="verMensaje(${msg.id})" title="Ver detalle"><i class="bi bi-eye"></i></button>
                    ${msg.estado === 'Pendiente' ? 
                        `<button class="btn btn-sm btn-success me-1" onclick="marcarAtendido(${msg.id})" title="Marcar Atendido"><i class="bi bi-check-lg"></i></button>` : 
                        ''
                    }
                    <button class="btn btn-sm btn-danger" onclick="eliminarMensaje(${msg.id})" title="Eliminar"><i class="bi bi-trash"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    // Función para actualizar KPIs
    function actualizarKPIs() {
        const total = mensajesGlobal.length;
        const pendientes = mensajesGlobal.filter(m => m.estado === 'Pendiente').length;
        const atendidos = total - pendientes;

        document.getElementById('kpiTotal').textContent = total;
        document.getElementById('kpiPendientes').textContent = pendientes;
        document.getElementById('kpiAtendidos').textContent = atendidos;
    }

    // Funciones globales para botones
    window.verMensaje = function(id) {
        const msg = mensajesGlobal.find(m => m.id === id);
        if (msg) {
            document.getElementById('modalNombre').textContent = msg.nombres + ' ' + msg.apellidos;
            document.getElementById('modalCorreo').textContent = msg.correo;
            document.getElementById('modalCorreo').href = 'mailto:' + msg.correo;
            document.getElementById('modalTelefono').textContent = msg.telefono || 'No proporcionado';
            document.getElementById('modalMotivo').textContent = msg.motivo;
            document.getElementById('modalTexto').textContent = msg.mensaje;
            
            // Configurar botón de WhatsApp dinámicamente
            const btnWhatsapp = document.getElementById('btnResponderWhatsapp');
            if (msg.telefono) {
                btnWhatsapp.style.display = 'inline-block';
                btnWhatsapp.onclick = function() {
                    // Limpiar el número de teléfono (quitar espacios)
                    let numero = msg.telefono.replace(/\s+/g, '');
                    // Si el número tiene 9 dígitos (formato estándar Perú), agregar el código de país 51
                    if (numero.length === 9) {
                        numero = '51' + numero;
                    }
                    const textoWhatsApp = `Hola ${msg.nombres}, somos de la Capilla María Maestra. Nos comunicamos en respuesta a tu consulta sobre "${msg.motivo}".\n\n`;
                    const urlWhatsApp = `https://wa.me/${numero}?text=${encodeURIComponent(textoWhatsApp)}`;
                    window.open(urlWhatsApp, '_blank');
                };
            } else {
                // Si no hay teléfono registrado, ocultar el botón de WhatsApp
                btnWhatsapp.style.display = 'none';
            }
            
            const modal = new bootstrap.Modal(document.getElementById('mensajeModal'));
            modal.show();
        }
    };

    window.marcarAtendido = function(id) {
        fetch(`/api/mensajes/${id}/estado`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ estado: 'Atendido' })
        })
        .then(response => {
            if(response.ok) {
                Swal.fire({
                    icon: 'success',
                    title: '¡Actualizado!',
                    text: 'El mensaje ha sido marcado como atendido.',
                    timer: 2000,
                    showConfirmButton: false
                });
                cargarMensajes(); // Recargar datos
            }
        })
        .catch(error => console.error("Error actualizando estado:", error));
    };

    window.eliminarMensaje = function(id) {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "Esta acción no se puede deshacer.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`/api/mensajes/${id}`, { method: 'DELETE' })
                .then(response => {
                    if(response.ok) {
                        Swal.fire('¡Eliminado!', 'El registro fue eliminado de la base de datos.', 'success');
                        cargarMensajes(); // Recargar
                    }
                })
                .catch(error => console.error("Error eliminando:", error));
            }
        });
    };

});
