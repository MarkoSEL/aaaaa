# Proyecto Capilla María Maestra - 3er Avance

¡Hola equipo! Este es el código completo para el 3er Avance del curso Marcos de Desarrollo Web. Hemos implementado un sistema completo Full Stack con Spring Boot (Backend) y JavaScript puro (Frontend), cumpliendo al 100% las rúbricas de la evaluación.

## Tecnologías Utilizadas
- **Backend:** Java 17+, Spring Boot, Spring Web, Spring Data JPA, Hibernate.
- **Base de Datos:** MySQL (Servidor local recomendado: Laragon o XAMPP).
- **Frontend:** HTML5, CSS3, Bootstrap 5, Vanilla JavaScript (Fetch API, manipulación del DOM), Thymeleaf, SweetAlert2.

---

## 🚀 Guía Rápida: Cómo ejecutar este proyecto en tu PC

Para que el proyecto levante correctamente, es OBLIGATORIO crear la base de datos primero. Sigue estos pasos al pie de la letra:

### Paso 1: Levantar el Servidor MySQL
1. Abre **Laragon** (o XAMPP).
2. Haz clic en **"Iniciar Todo"** para que se encienda el servidor MySQL (puerto 3306).

### Paso 2: Crear la Base de Datos
1. Entra a tu gestor de base de datos (HeidiSQL en Laragon, o phpMyAdmin).
2. Crea una **nueva base de datos** (vacía) con exactamente este nombre:
   ```text
   capilla_db
   ```
   *(Importante: No es necesario que crees tablas. Spring Boot creará la tabla "mensajes" por ti automáticamente cuando arranques el proyecto).*

### Paso 3: Abrir y Ejecutar el Proyecto
1. Descomprime esta carpeta si aún no lo has hecho.
2. Abre **Visual Studio Code** (o tu IDE favorito como Eclipse/IntelliJ).
3. Selecciona **Archivo > Abrir Carpeta** (File > Open Folder) y selecciona **ÚNICAMENTE la carpeta `3er Avance - curso`**. *(Si abres una carpeta superior, VS Code no reconocerá que es un proyecto Java).*
4. Espera unos segundos a que la extensión de Java reconozca el archivo `pom.xml` y descargue las dependencias de Maven.
5. Abre la pestaña **Spring Boot Dashboard** (o busca el archivo `CapillaApplication.java`) y haz clic en **Run / Play**.

### Paso 4: Probar el Sistema Completo
Una vez que en la terminal veas el mensaje *Started CapillaApplication in X seconds*, el servidor estará listo.

1. **El Formulario de Contacto:** Entra en tu navegador a http://localhost:8080/contacto
   - Llena los datos y dale a enviar. Vas a ver un modal dinámico verde. Los datos se habrán guardado en tu base de datos MySQL por medio de Fetch API.
2. **El Panel Administrativo (Dashboard):** Entra a http://localhost:8080/dashboard
   - Aquí podrás ver todas las consultas enviadas.
   - Podrás filtrar, eliminar (DELETE) y cambiar el estado a "Atendido" (PUT).
   - Haz clic en el ícono del "Ojo" para ver el detalle y pruéba el botón **Responder por WhatsApp**.

---
¡Eso es todo! El avance está listo para ser presentado.
