package com.finora.dto;

import com.finora.entity.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionRequest(
        @NotBlank(message = "Enter a title.") @Size(max = 100, message = "Title is too long.") String title,
        @NotNull(message = "Enter an amount.") @DecimalMin(value = "0.01", message = "Amount must be above zero.")
        @Digits(integer = 10, fraction = 2, message = "Use at most 10 digits and 2 decimals.") BigDecimal amount,
        @NotNull(message = "Choose a type.") TransactionType type,
        @NotNull(message = "Choose a category.") Category category,
        @NotNull(message = "Choose a date.") LocalDate date,
        @NotNull(message = "Choose a payment method.") PaymentMethod paymentMethod,
        @Size(max = 255, message = "Note is too long.") String description) {
}
