package com.finora.controller;

import com.finora.dto.*;
import com.finora.security.AppUser;
import com.finora.service.PlanningService;
import jakarta.validation.Valid;
import java.time.LocalDate;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/plan")
public class PlanningController {

    private final PlanningService service;

    public PlanningController(PlanningService service) {
        this.service = service;
    }

    @GetMapping
    public PlanResponse plan(@AuthenticationPrincipal AppUser user) {
        return service.plan(user.getId(), LocalDate.now());
    }

    @PostMapping("/budgets")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void saveBudget(@AuthenticationPrincipal AppUser user, @Valid @RequestBody BudgetRequest request) {
        service.saveBudget(user.getId(), request, LocalDate.now());
    }

    @DeleteMapping("/budgets/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBudget(@AuthenticationPrincipal AppUser user, @PathVariable("id") Long id) {
        service.deleteBudget(user.getId(), id);
    }

    @PostMapping("/goals")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void createGoal(@AuthenticationPrincipal AppUser user, @Valid @RequestBody GoalRequest request) {
        service.saveGoal(user.getId(), null, request);
    }

    @PutMapping("/goals/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void updateGoal(@AuthenticationPrincipal AppUser user, @PathVariable("id") Long id,
            @Valid @RequestBody GoalRequest request) {
        service.saveGoal(user.getId(), id, request);
    }

    @DeleteMapping("/goals/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteGoal(@AuthenticationPrincipal AppUser user, @PathVariable("id") Long id) {
        service.deleteGoal(user.getId(), id);
    }
}
