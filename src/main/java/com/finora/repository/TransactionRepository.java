package com.finora.repository;

import com.finora.entity.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findAllByUserId(Long userId);

    Optional<Transaction> findByIdAndUserId(Long id, Long userId);

    @Query("""
            select t from Transaction t where t.user.id = :userId
              and (:type is null or t.type = :type)
              and (:category is null or t.category = :category)
              and (:from is null or t.transactionDate >= :from)
              and (:to is null or t.transactionDate <= :to)
              and lower(t.title) like lower(concat('%', :q, '%'))""")
    Page<Transaction> search(@Param("userId") Long userId, @Param("q") String q,
            @Param("type") TransactionType type, @Param("category") Category category,
            @Param("from") LocalDate from, @Param("to") LocalDate to, Pageable pageable);
}
