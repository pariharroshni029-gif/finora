package com.finora.dto;

import java.util.List;

public record PageResponse(List<TransactionResponse> items, int page, int totalPages, long totalItems) {
}
