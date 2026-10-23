
package com.example.hire_smart.services;

import com.example.hire_smart.entity.Notification;
import com.example.hire_smart.repository.NotificationRepository;
import com.example.hire_smart.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NotificationServices {

    private final NotificationRepository repository;
    private final UserRepository userRepository;

    public NotificationServices(
            NotificationRepository repository,
            UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }

    public Notification createNotification(Notification notification) {
        if (notification.getUser() == null
                || notification.getUser().getId() == null) {
            throw new RuntimeException("User is required");
        }

        Long userId = notification.getUser().getId();

        notification.setUser(userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException(
                        "User not found")));

        if (notification.getMessage() == null
                || notification.getMessage().isBlank()) {
            throw new RuntimeException("Notification message is required");
        }

        notification.setRead(false);

        return repository.save(notification);
    }

    public List<Notification> getAllNotifications() {
        return repository.findAll();
    }

    public Notification getNotificationById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Notification not found"));
    }

    public List<Notification> getNotificationsByUser(Long userId) {
        return repository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Notification> getUnreadNotifications(Long userId) {
        return repository.findByUserIdAndReadFalse(userId);
    }

    public Notification markAsRead(Long id) {
        Notification notification = getNotificationById(id);
        notification.setRead(true);

        return repository.save(notification);
    }

    public void deleteNotification(Long id) {
        repository.delete(getNotificationById(id));
    }
}

