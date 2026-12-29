package com.finora.controller;

import com.finora.dto.*;
import com.finora.entity.*;
import com.finora.security.AppUser;
import com.finora.service.TransactionService;
import jakarta.validation.Valid;
import java.time.LocalDate;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService service;

    public TransactionController(TransactionService service) {
        this.service = service;
    }

    @GetMapping
    public PageResponse search(@AuthenticationPrincipal AppUser user,
            @RequestParam(name = "q", defaultValue = "") String q,
            @RequestParam(name = "type", required = false) TransactionType type,
            @RequestParam(name = "category", required = false) Category category,
            @RequestParam(name = "from", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(name = "to", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(name = "page", defaultValue = "0") int page) {
        return service.search(user.getId(), q, type, category, from, to, page);
    }

    @GetMapping("/summary")
    public SummaryResponse summary(@AuthenticationPrincipal AppUser user) {
        return service.summary(user.getId(), LocalDate.now());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TransactionResponse create(@AuthenticationPrincipal AppUser user,
            @Valid @RequestBody TransactionRequest request) {
        return service.create(user.getId(), request);
    }

    @PutMapping("/{id}")
    public TransactionResponse update(@AuthenticationPrincipal AppUser user, @PathVariable("id") Long id,
            @Valid @RequestBody TransactionRequest request) {
        return service.update(user.getId(), id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal AppUser user, @PathVariable("id") Long id) {
        service.delete(user.getId(), id);
    }
}
