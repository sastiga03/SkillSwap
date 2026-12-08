package com.skillswap.exchangeservice.controller;

import com.skillswap.exchangeservice.model.LearningSession;
import com.skillswap.exchangeservice.model.Notification;
import com.skillswap.exchangeservice.model.SkillSwap;
import com.skillswap.exchangeservice.repository.LearningSessionRepository;
import com.skillswap.exchangeservice.repository.NotificationRepository;
import com.skillswap.exchangeservice.repository.SkillSwapRepository;
import com.skillswap.exchangeservice.security.AuthenticatedUser;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/overview")
public class OverviewController {

    private final SkillSwapRepository swapRepository;
    private final LearningSessionRepository sessionRepository;
    private final NotificationRepository notificationRepository;

    public OverviewController(SkillSwapRepository swapRepository,
                              LearningSessionRepository sessionRepository,
                              NotificationRepository notificationRepository) {
        this.swapRepository = swapRepository;
        this.sessionRepository = sessionRepository;
        this.notificationRepository = notificationRepository;
    }

    @GetMapping
    public Map<String, Object> getOverview(@AuthenticationPrincipal AuthenticatedUser user) {
        List<SkillSwap> swaps = swapRepository.findAllByUserId(user.getId());
        long activeSwapsCount = swaps.stream()
                .filter(s -> s.getStatus() == SkillSwap.Status.ACCEPTED)
                .count();
        long pendingSwapsCount = swaps.stream()
                .filter(s -> s.getStatus() == SkillSwap.Status.PENDING)
                .count();

        List<LearningSession> allSessions = sessionRepository.findAllByUserId(user.getId());
        List<LearningSession> scheduled = allSessions.stream()
                .filter(s -> s.getStatus() == LearningSession.Status.SCHEDULED)
                .toList();

        List<Map<String, Object>> upcomingSessions = scheduled.stream()
                .limit(3)
                .map(s -> {
                    boolean isCreator = s.getCreatedByUserId().equals(user.getId());
                    String displayPartnerName = isCreator ? s.getPartnerName() : s.getCreatedByUserName();
                    String displayMode = isCreator
                            ? s.getMode().name()
                            : (s.getMode() == LearningSession.Mode.TEACHING ? "LEARNING" : "TEACHING");

                    Map<String, Object> map = new LinkedHashMap<>();
                    map.put("id", s.getId());
                    map.put("topic", s.getTopic());
                    map.put("skill", s.getSkill());
                    map.put("date", s.getDate());
                    map.put("time", s.getTime());
                    map.put("status", s.getStatus().name());
                    map.put("displayPartnerName", displayPartnerName);
                    map.put("displayMode", displayMode);
                    return map;
                })
                .toList();

        List<Notification> allNotifs = notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        long unreadCount = allNotifs.stream()
                .filter(n -> !Boolean.TRUE.equals(n.getRead()))
                .count();

        List<Map<String, Object>> recentNotifications = allNotifs.stream()
                .limit(3)
                .map(n -> {
                    Map<String, Object> map = new LinkedHashMap<>();
                    map.put("id", n.getId());
                    map.put("type", n.getType());
                    map.put("title", n.getTitle());
                    map.put("message", n.getMessage());
                    map.put("link", n.getLink());
                    map.put("read", Boolean.TRUE.equals(n.getRead()));
                    map.put("createdAt", n.getCreatedAt() != null ? n.getCreatedAt().toString() : "");
                    return map;
                })
                .toList();

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("success", true);
        response.put("activeSwapsCount", activeSwapsCount);
        response.put("pendingSwapsCount", pendingSwapsCount);
        response.put("scheduledSessionsCount", scheduled.size());
        response.put("unreadNotificationsCount", unreadCount);
        response.put("upcomingSessions", upcomingSessions);
        response.put("recentNotifications", recentNotifications);
        return response;
    }
}
