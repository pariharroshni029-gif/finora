package com.finora.dto;

import com.finora.entity.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionResponse(Long id, String title, BigDecimal amount, TransactionType type,
        Category category, LocalDate date, PaymentMethod paymentMethod, String description) {

    public static TransactionResponse from(Transaction t) {
        return new TransactionResponse(t.getId(), t.getTitle(), t.getAmount(), t.getType(), t.getCategory(),
                t.getTransactionDate(), t.getPaymentMethod(), t.getDescription());
    }
}
