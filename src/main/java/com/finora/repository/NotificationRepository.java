package com.finora.repository;

import com.finora.entity.Notification;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findAllByUserId(Long userId);

    Optional<Notification> findByIdAndUserId(Long id, Long userId);
}
