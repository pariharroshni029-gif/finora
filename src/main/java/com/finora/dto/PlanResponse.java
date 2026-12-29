package com.finora.dto;

import com.finora.entity.Category;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record PlanResponse(List<BudgetItem> budgets, List<GoalItem> goals, List<String> insights) {

    public record BudgetItem(Long id, Category category, BigDecimal limit, BigDecimal spent) {
    }

    public record GoalItem(Long id, String name, BigDecimal target, BigDecimal saved, LocalDate date) {
    }
}
