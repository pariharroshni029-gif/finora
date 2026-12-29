package com.finora.dto;

import com.finora.entity.Category;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record BudgetRequest(@NotNull(message = "Choose a category.") Category category,
        @NotNull(message = "Enter a limit.") @DecimalMin(value = "0.01", message = "Limit must be above zero.")
        @Digits(integer = 10, fraction = 2, message = "Limit is not a valid amount.") BigDecimal limit) {
}
