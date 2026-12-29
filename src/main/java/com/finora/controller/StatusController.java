package com.finora.controller;

import com.finora.dto.StatusResponse;
import com.finora.service.StatusService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StatusController {

    private final StatusService service;

    public StatusController(StatusService service) {
        this.service = service;
    }

    @GetMapping("/api/status")
    public StatusResponse status() {
        return service.check();
    }
}
