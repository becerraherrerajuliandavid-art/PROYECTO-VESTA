package com.hotelvesta.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PruebaController {

    @GetMapping("/prueba")
    public String probarBackend() {
        return "¡Hotel Vesta! El backend está funcionando correctamente.";
    }
}