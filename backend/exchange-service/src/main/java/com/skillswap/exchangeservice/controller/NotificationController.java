package com.skillswap.exchangeservice.controller;

import com.skillswap.exchangeservice.model.Notification;
import com.skillswap.exchangeservice.repository.NotificationRepository;
import com.skillswap.exchangeservice.security.AuthenticatedUser;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationRepository notificationRepository;

    public NotificationController(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @GetMapping
    public Map<String, Object> getMyNotifications(@AuthenticationPrincipal AuthenticatedUser user) {
        List<Notification> items = notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        List<Map<String, Object>> result = items.stream().map(n -> {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("id", n.getId());
            map.put("type", n.getType());
            map.put("title", n.getTitle());
            map.put("message", n.getMessage());
            map.put("link", n.getLink());
            map.put("read", Boolean.TRUE.equals(n.getRead()));
            map.put("createdAt", n.getCreatedAt() != null ? n.getCreatedAt().toString() : "");
            return map;
        }).toList();
        return Map.of("success", true, "notifications", result);
    }

    @PatchMapping("/read-all")
    public Map<String, Object> markAllRead(@AuthenticationPrincipal AuthenticatedUser user) {
        List<Notification> items = notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        items.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(items);
        return Map.of("success", true);
    }

    @PatchMapping("/{id}/read")
    public Map<String, Object> markOneRead(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long id) {
        Notification notif = notificationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Notification not found"));
        if (!notif.getUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized");
        }
        notif.setRead(true);
        notificationRepository.save(notif);
        return Map.of("success", true);
    }
}
