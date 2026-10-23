
package com.example.hire_smart.controller;

import com.example.hire_smart.entity.Notification;
import com.example.hire_smart.services.NotificationServices;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationServices services;

    public NotificationController(NotificationServices services) {
        this.services = services;
    }

    @PostMapping
    public ResponseEntity<Notification> create(
            @RequestBody Notification notification) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(services.createNotification(notification));
    }

    @GetMapping
    public ResponseEntity<List<Notification>> getAll() {
        return ResponseEntity.ok(services.getAllNotifications());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Notification> getById(
            @PathVariable Long id) {
        return ResponseEntity.ok(services.getNotificationById(id));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Notification>> getByUser(
            @PathVariable Long userId) {
        return ResponseEntity.ok(
                services.getNotificationsByUser(userId));
    }

    @GetMapping("/user/{userId}/unread")
    public ResponseEntity<List<Notification>> getUnread(
            @PathVariable Long userId) {
        return ResponseEntity.ok(
                services.getUnreadNotifications(userId));
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<Notification> markAsRead(
            @PathVariable Long id) {
        return ResponseEntity.ok(services.markAsRead(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        services.deleteNotification(id);
        return ResponseEntity.noContent().build();
    }
}
