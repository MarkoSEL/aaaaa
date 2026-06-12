package com.utp.capillaweb.service;

import com.utp.capillaweb.model.Mensaje;
import com.utp.capillaweb.repository.MensajeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MensajeService {

    @Autowired
    private MensajeRepository mensajeRepository;

    // Crear o guardar un mensaje (Create/Update)
    public Mensaje guardarMensaje(Mensaje mensaje) {
        return mensajeRepository.save(mensaje);
    }

    // Listar todos los mensajes (Read)
    public List<Mensaje> listarTodos() {
        return mensajeRepository.findAll();
    }

    // Buscar por ID
    public Optional<Mensaje> buscarPorId(Long id) {
        return mensajeRepository.findById(id);
    }

    // Eliminar por ID (Delete)
    public boolean eliminarMensaje(Long id) {
        if (mensajeRepository.existsById(id)) {
            mensajeRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
