package com.utp.capillaweb.controller;

import com.utp.capillaweb.model.Mensaje;
import com.utp.capillaweb.repository.MensajeRepository;
import com.utp.capillaweb.service.MensajeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mensajes")
public class MensajeRestController {

    @Autowired
    private MensajeService mensajeService;

    // Create (C)
    @PostMapping
    public ResponseEntity<Mensaje> crearMensaje(@Valid @RequestBody Mensaje mensaje) {
        Mensaje nuevoMensaje = mensajeService.guardarMensaje(mensaje);
        return ResponseEntity.ok(nuevoMensaje);
    }

    // Read (R)
    @GetMapping
    public List<Mensaje> listarMensajes() {
        return mensajeService.listarTodos();
    }

    // Update Status (U)
    @PutMapping("/{id}/estado")
    public ResponseEntity<Mensaje> cambiarEstado(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        return mensajeService.buscarPorId(id).map(mensaje -> {
            String nuevoEstado = body.get("estado");
            if (nuevoEstado != null) {
                mensaje.setEstado(nuevoEstado);
                mensajeService.guardarMensaje(mensaje);
            }
            return ResponseEntity.ok(mensaje);
        }).orElse(ResponseEntity.notFound().build());
    }

    // Delete (D)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarMensaje(@PathVariable Long id) {
        if (mensajeService.eliminarMensaje(id)) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
