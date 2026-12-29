package com.finora.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record GoalRequest(@NotBlank(message = "Name the goal.") @Size(max = 80, message = "Name is too long.") String name,
        @NotNull(message = "Enter a target.") @DecimalMin(value = "0.01", message = "Target must be above zero.")
        @Digits(integer = 10, fraction = 2, message = "Target is not a valid amount.") BigDecimal target,
        @NotNull(message = "Enter the saved amount.") @DecimalMin(value = "0", message = "Saved amount cannot be negative.")
        @Digits(integer = 10, fraction = 2, message = "Saved is not a valid amount.") BigDecimal saved,
        @NotNull(message = "Choose a target date.") LocalDate date) {
}
