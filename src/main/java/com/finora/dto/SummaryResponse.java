package com.finora.dto;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/** Lists run oldest to newest. balance holds last month's and this month's closing balance. */
public record SummaryResponse(List<String> months, List<BigDecimal> income, List<BigDecimal> expense,
        List<BigDecimal> balance, Map<String, BigDecimal> categories, List<TransactionResponse> recent) {
}
