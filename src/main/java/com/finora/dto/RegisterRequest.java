package com.finora.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Enter your name.") @Size(max = 80) String name,
        @NotBlank @Email(message = "Enter a valid email address.") @Size(max = 120) String email,
        @NotBlank @Size(min = 8, max = 72, message = "Password must be 8 to 72 characters.")
        @Pattern(regexp = "(?=.*[A-Za-z])(?=.*[0-9]).*", message = "Use a letter and a number.") String password) {
}
