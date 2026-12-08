package com.skillswap.exchangeservice.controller;

import com.skillswap.exchangeservice.client.UserServiceClient;
import com.skillswap.exchangeservice.model.CreditTransaction;
import com.skillswap.exchangeservice.model.LearningSession;
import com.skillswap.exchangeservice.model.Notification;
import com.skillswap.exchangeservice.repository.CreditTransactionRepository;
import com.skillswap.exchangeservice.repository.LearningSessionRepository;
import com.skillswap.exchangeservice.repository.NotificationRepository;
import com.skillswap.exchangeservice.security.AuthenticatedUser;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.*;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private final LearningSessionRepository sessionRepository;
    private final CreditTransactionRepository creditTransactionRepository;
    private final NotificationRepository notificationRepository;
    private final UserServiceClient userServiceClient;

    public SessionController(LearningSessionRepository sessionRepository,
                             CreditTransactionRepository creditTransactionRepository,
                             NotificationRepository notificationRepository,
                             UserServiceClient userServiceClient) {
        this.sessionRepository = sessionRepository;
        this.creditTransactionRepository = creditTransactionRepository;
        this.notificationRepository = notificationRepository;
        this.userServiceClient = userServiceClient;
    }

    @GetMapping
    public Map<String, Object> getMySessions(@AuthenticationPrincipal AuthenticatedUser user) {
        List<LearningSession> sessions = sessionRepository.findAllByUserId(user.getId());
        List<Map<String, Object>> result = sessions.stream()
                .map(s -> toSessionResponse(s, user.getId()))
                .toList();
        return Map.of("success", true, "sessions", result);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> scheduleSession(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestBody Map<String, Object> body) {
        Long partnerId = parseLong(body.get("partnerId"));
        Long swapId = parseLong(body.get("swapId"));
        String topic = trimOrNull(body.get("topic"));
        String skill = trimOrNull(body.get("skill"));
        String modeStr = trimOrNull(body.get("mode"));
        String date = trimOrNull(body.get("date"));
        String time = trimOrNull(body.get("time"));
        String notes = trimOrNull(body.get("notes"));
        int durationHours = parseInt(body.get("durationHours"), 1);

        if (partnerId == null || partnerId.equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Valid partnerId is required");
        }
        if (topic == null || date == null || time == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Topic, date, and time are required");
        }

        UserServiceClient.RemoteUserSummary partner = userServiceClient.getUserById(partnerId);
        if (partner == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Partner not found");
        }

        LearningSession session = new LearningSession();
        session.setSwapId(swapId);
        session.setCreatedByUserId(user.getId());
        session.setCreatedByUserName(user.getName());
        session.setPartnerId(partnerId);
        session.setPartnerName(partner.getName());
        session.setTopic(topic);
        session.setSkill(skill != null ? skill : topic);
        session.setMode(modeStr != null && modeStr.equalsIgnoreCase("TEACHING")
                ? LearningSession.Mode.TEACHING
                : LearningSession.Mode.LEARNING);
        session.setDate(date);
        session.setTime(time);
        session.setDurationHours(Math.max(1, durationHours));
        session.setStatus(LearningSession.Status.SCHEDULED);
        session.setNotes(notes != null ? notes : "");

        LearningSession saved = sessionRepository.save(session);

        Notification notif = new Notification(
                partnerId,
                "SESSION_SCHEDULED",
                "New Learning Session Scheduled",
                user.getName() + " scheduled \"" + topic + "\" on " + date + " at " + time + ".",
                "/dashboard/sessions"
        );
        notificationRepository.save(notif);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "session", toSessionResponse(saved, user.getId())));
    }

    @PostMapping("/{id}/complete")
    public Map<String, Object> completeSession(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long id) {
        LearningSession session = sessionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Session not found"));

        if (!session.getCreatedByUserId().equals(user.getId()) && !session.getPartnerId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized for this session");
        }
        if (session.getStatus() != LearningSession.Status.SCHEDULED) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only scheduled sessions can be completed");
        }

        session.setStatus(LearningSession.Status.COMPLETED);
        LearningSession saved = sessionRepository.save(session);

        int credits = Math.max(1, session.getDurationHours());
        boolean creatorTeaches = session.getMode() == LearningSession.Mode.TEACHING;
        Long teacherId = creatorTeaches ? session.getCreatedByUserId() : session.getPartnerId();
        String teacherName = creatorTeaches ? session.getCreatedByUserName() : session.getPartnerName();
        Long learnerId = creatorTeaches ? session.getPartnerId() : session.getCreatedByUserId();
        String learnerName = creatorTeaches ? session.getPartnerName() : session.getCreatedByUserName();

        Integer teacherUpdatedCredits = userServiceClient.adjustCredits(teacherId, credits);
        Integer learnerUpdatedCredits = userServiceClient.adjustCredits(learnerId, -credits);

        creditTransactionRepository.save(new CreditTransaction(
                teacherId,
                saved.getId(),
                CreditTransaction.Type.EARNED,
                credits,
                "Taught " + session.getTopic() + " to " + learnerName
        ));

        creditTransactionRepository.save(new CreditTransaction(
                learnerId,
                saved.getId(),
                CreditTransaction.Type.SPENT,
                -credits,
                "Learned " + session.getTopic() + " with " + teacherName
        ));

        notificationRepository.save(new Notification(
                teacherId,
                "CREDITS",
                "Skill Credits Earned",
                "+" + credits + " Skill Credit earned for teaching \"" + session.getTopic() + "\".",
                "/dashboard/credits"
        ));

        notificationRepository.save(new Notification(
                learnerId,
                "SESSION_COMPLETED",
                "Session Completed",
                "Completed \"" + session.getTopic() + "\" with " + teacherName + " (" + credits + " credit used).",
                "/dashboard/sessions"
        ));

        Integer viewerCredits = user.getId().equals(teacherId) ? teacherUpdatedCredits : learnerUpdatedCredits;

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("success", true);
        response.put("session", toSessionResponse(saved, user.getId()));
        response.put("updatedCredits", viewerCredits != null ? viewerCredits : 0);
        return response;
    }

    private Map<String, Object> toSessionResponse(LearningSession s, Long viewerId) {
        boolean isCreator = s.getCreatedByUserId().equals(viewerId);
        Long displayPartnerId = isCreator ? s.getPartnerId() : s.getCreatedByUserId();
        String displayPartnerName = isCreator ? s.getPartnerName() : s.getCreatedByUserName();
        String displayMode;
        if (isCreator) {
            displayMode = s.getMode().name();
        } else {
            displayMode = s.getMode() == LearningSession.Mode.TEACHING ? "LEARNING" : "TEACHING";
        }

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", s.getId());
        map.put("swapId", s.getSwapId());
        map.put("createdByUserId", s.getCreatedByUserId());
        map.put("partnerId", s.getPartnerId());
        map.put("displayPartnerId", displayPartnerId);
        map.put("displayPartnerName", displayPartnerName);
        map.put("partnerName", displayPartnerName);
        map.put("topic", s.getTopic());
        map.put("skill", s.getSkill());
        map.put("mode", s.getMode().name());
        map.put("displayMode", displayMode);
        map.put("date", s.getDate());
        map.put("time", s.getTime());
        map.put("durationHours", s.getDurationHours());
        map.put("status", s.getStatus().name());
        map.put("notes", s.getNotes() != null ? s.getNotes() : "");
        return map;
    }

    private Long parseLong(Object value) {
        if (value == null) return null;
        if (value instanceof Number n) return n.longValue();
        try {
            return Long.parseLong(value.toString().trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private int parseInt(Object value, int fallback) {
        if (value == null) return fallback;
        if (value instanceof Number n) return n.intValue();
        try {
            return Integer.parseInt(value.toString().trim());
        } catch (NumberFormatException e) {
            return fallback;
        }
    }

    private String trimOrNull(Object value) {
        if (value == null) return null;
        String s = value.toString().trim();
        return s.isEmpty() ? null : s;
    }
}
