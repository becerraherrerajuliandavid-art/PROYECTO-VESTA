
package com.hotelvesta.backend.controller;

import com.hotelvesta.backend.entity.Huesped;
import com.hotelvesta.backend.repository.HuespedRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/huespedes")
@CrossOrigin(origins = "http://localhost:5173")
public class HuespedController {

    private final HuespedRepository huespedRepository;

    public HuespedController(HuespedRepository huespedRepository) {
        this.huespedRepository = huespedRepository;
    }

    @GetMapping
    public List<Huesped> listarHuespedes() {
        return huespedRepository.findAll();
    }

    @PostMapping
    public Huesped guardarHuesped(@RequestBody Huesped huesped) {
        return huespedRepository.save(huesped);
    }

    @PutMapping("/{id}")
    public Huesped actualizarHuesped(
            @PathVariable Integer id,
            @RequestBody Huesped datosActualizados) {

        Huesped huesped = huespedRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Huésped no encontrado"));

        huesped.setNombre(datosActualizados.getNombre());
        huesped.setApellido(datosActualizados.getApellido());
        huesped.setDocumento(datosActualizados.getDocumento());
        huesped.setTelefono(datosActualizados.getTelefono());
        huesped.setCorreo(datosActualizados.getCorreo());

        return huespedRepository.save(huesped);
    }
@DeleteMapping("/{id}")
public void eliminarHuesped(@PathVariable Integer id) {

    Huesped huesped = huespedRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Huésped no encontrado"));

    huespedRepository.delete(huesped);
}
}

