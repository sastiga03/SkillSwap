package com.skillswap.exchangeservice.controller;

import com.skillswap.exchangeservice.client.UserServiceClient;
import com.skillswap.exchangeservice.model.Conversation;
import com.skillswap.exchangeservice.model.Notification;
import com.skillswap.exchangeservice.model.SkillSwap;
import com.skillswap.exchangeservice.model.SwapMilestone;
import com.skillswap.exchangeservice.repository.ConversationRepository;
import com.skillswap.exchangeservice.repository.NotificationRepository;
import com.skillswap.exchangeservice.repository.SkillSwapRepository;
import com.skillswap.exchangeservice.security.AuthenticatedUser;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/swaps")
public class SwapController {

    private final SkillSwapRepository swapRepository;
    private final ConversationRepository conversationRepository;
    private final NotificationRepository notificationRepository;
    private final UserServiceClient userServiceClient;

    public SwapController(SkillSwapRepository swapRepository,
                          ConversationRepository conversationRepository,
                          NotificationRepository notificationRepository,
                          UserServiceClient userServiceClient) {
        this.swapRepository = swapRepository;
        this.conversationRepository = conversationRepository;
        this.notificationRepository = notificationRepository;
        this.userServiceClient = userServiceClient;
    }

    @GetMapping
    public Map<String, Object> getMySwaps(@AuthenticationPrincipal AuthenticatedUser user) {
        List<SkillSwap> swaps = swapRepository.findAllByUserId(user.getId());
        List<Map<String, Object>> result = swaps.stream()
                .map(swap -> toSwapResponse(swap, user.getId()))
                .toList();
        return Map.of("success", true, "swaps", result);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> proposeSwap(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestBody Map<String, Object> body) {
        Long partnerId = parseLong(body.get("partnerId"));
        String teachSkill = trimOrNull(body.get("teachSkill"));
        String learnSkill = trimOrNull(body.get("learnSkill"));
        String language = trimOrNull(body.get("language"));
        String note = trimOrNull(body.get("note"));

        if (partnerId == null || partnerId.equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Valid partner is required");
        }
        if (teachSkill == null || learnSkill == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Both teachSkill and learnSkill are required");
        }

        UserServiceClient.RemoteUserSummary sender = userServiceClient.getUserById(user.getId());
        UserServiceClient.RemoteUserSummary partner = userServiceClient.getUserById(partnerId);
        if (partner == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Partner not found");
        }

        SkillSwap swap = new SkillSwap();
        swap.setFromUserId(user.getId());
        swap.setFromUserName(sender != null ? sender.getName() : user.getName());
        swap.setFromUserInitials(sender != null ? sender.getInitials() : "U");
        swap.setFromUserHeadline(sender != null && sender.getHeadline() != null ? sender.getHeadline() : "");
        swap.setToUserId(partnerId);
        swap.setToUserName(partner.getName());
        swap.setToUserInitials(partner.getInitials());
        swap.setToUserHeadline(partner.getHeadline() != null ? partner.getHeadline() : "");
        swap.setTeachSkill(teachSkill);
        swap.setLearnSkill(learnSkill);
        swap.setLanguage(language != null ? language : "English");
        swap.setNote(note != null ? note : "");
        swap.setStatus(SkillSwap.Status.PENDING);

        List<String> defaultMilestones = List.of(
                "Week 1: Foundations & Goal Alignment",
                "Week 2: Guided Practice & Feedback",
                "Week 3: Mini Project & Walkthrough",
                "Week 4: Review & Skill Reflection"
        );
        for (int i = 0; i < defaultMilestones.size(); i++) {
            swap.getMilestones().add(new SwapMilestone(swap, defaultMilestones.get(i), i + 1));
        }

        SkillSwap saved = swapRepository.save(swap);

        Notification notif = new Notification(
                partnerId,
                "SWAP_REQUEST",
                "New Skill Swap Proposal",
                (sender != null ? sender.getName() : user.getName()) +
                        " wants to teach " + teachSkill + " and learn " + learnSkill + ".",
                "/dashboard/swaps"
        );
        notificationRepository.save(notif);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "swap", toSwapResponse(saved, user.getId())));
    }

    @PatchMapping("/{id}/status")
    public Map<String, Object> updateSwapStatus(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long id,
            @RequestBody Map<String, Object> body) {
        SkillSwap swap = swapRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Swap not found"));

        if (!swap.getFromUserId().equals(user.getId()) && !swap.getToUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized for this swap");
        }

        String statusStr = trimOrNull(body.get("status"));
        if (statusStr == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Status is required");
        }

        SkillSwap.Status nextStatus;
        try {
            nextStatus = SkillSwap.Status.valueOf(statusStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid swap status: " + statusStr);
        }

        swap.setStatus(nextStatus);
        SkillSwap saved = swapRepository.save(swap);

        if (nextStatus == SkillSwap.Status.ACCEPTED) {
            conversationRepository.findBetweenUsers(swap.getFromUserId(), swap.getToUserId())
                    .orElseGet(() -> {
                        Conversation convo = new Conversation();
                        convo.setUser1Id(swap.getFromUserId());
                        convo.setUser1Name(swap.getFromUserName());
                        convo.setUser1Initials(swap.getFromUserInitials());
                        convo.setUser1Headline(swap.getFromUserHeadline());
                        convo.setUser2Id(swap.getToUserId());
                        convo.setUser2Name(swap.getToUserName());
                        convo.setUser2Initials(swap.getToUserInitials());
                        convo.setUser2Headline(swap.getToUserHeadline());
                        convo.setUpdatedAt(Instant.now());
                        return conversationRepository.save(convo);
                    });
        }

        Long notifyUserId = swap.getFromUserId().equals(user.getId()) ? swap.getToUserId() : swap.getFromUserId();
        Notification notif = new Notification(
                notifyUserId,
                "SWAP_UPDATE",
                "Skill Swap " + capitalize(nextStatus.name()),
                user.getName() + " marked your swap (" + swap.getTeachSkill() + " / " + swap.getLearnSkill() + ") as " + nextStatus.name() + ".",
                "/dashboard/swaps"
        );
        notificationRepository.save(notif);

        return Map.of("success", true, "swap", toSwapResponse(saved, user.getId()));
    }

    @PatchMapping("/{swapId}/milestones/{milestoneId}")
    public Map<String, Object> toggleMilestone(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long swapId,
            @PathVariable Long milestoneId) {
        SkillSwap swap = swapRepository.findById(swapId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Swap not found"));

        if (!swap.getFromUserId().equals(user.getId()) && !swap.getToUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized for this swap");
        }

        SwapMilestone target = swap.getMilestones().stream()
                .filter(m -> m.getId().equals(milestoneId))
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Milestone not found"));

        target.setCompleted(!Boolean.TRUE.equals(target.getCompleted()));
        SkillSwap saved = swapRepository.save(swap);
        return Map.of("success", true, "swap", toSwapResponse(saved, user.getId()));
    }

    private Map<String, Object> toSwapResponse(SkillSwap swap, Long viewerId) {
        boolean isSender = swap.getFromUserId().equals(viewerId);
        Long partnerId = isSender ? swap.getToUserId() : swap.getFromUserId();
        String partnerName = isSender ? swap.getToUserName() : swap.getFromUserName();
        String partnerInitials = isSender ? swap.getToUserInitials() : swap.getFromUserInitials();
        String partnerRole = isSender ? swap.getToUserHeadline() : swap.getFromUserHeadline();
        String myTeachSkill = isSender ? swap.getTeachSkill() : swap.getLearnSkill();
        String myLearnSkill = isSender ? swap.getLearnSkill() : swap.getTeachSkill();

        List<Map<String, Object>> milestoneList = swap.getMilestones().stream()
                .sorted(Comparator.comparingInt(SwapMilestone::getWeekOrder))
                .map(m -> {
                    Map<String, Object> mMap = new LinkedHashMap<>();
                    mMap.put("id", m.getId());
                    mMap.put("title", m.getTitle());
                    mMap.put("completed", Boolean.TRUE.equals(m.getCompleted()));
                    mMap.put("weekOrder", m.getWeekOrder());
                    return mMap;
                })
                .toList();

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", swap.getId());
        map.put("fromUserId", swap.getFromUserId());
        map.put("toUserId", swap.getToUserId());
        map.put("partnerId", partnerId);
        map.put("partnerName", partnerName);
        map.put("partnerInitials", partnerInitials);
        map.put("partnerRole", partnerRole != null ? partnerRole : "");
        map.put("teachSkill", swap.getTeachSkill());
        map.put("learnSkill", swap.getLearnSkill());
        map.put("myTeachSkill", myTeachSkill);
        map.put("myLearnSkill", myLearnSkill);
        map.put("language", swap.getLanguage());
        map.put("note", swap.getNote() != null ? swap.getNote() : "");
        map.put("status", swap.getStatus().name());
        map.put("isIncoming", !isSender);
        map.put("createdAt", swap.getCreatedAt() != null ? swap.getCreatedAt().toString() : "");
        map.put("milestones", milestoneList);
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

    private String trimOrNull(Object value) {
        if (value == null) return null;
        String s = value.toString().trim();
        return s.isEmpty() ? null : s;
    }

    private String capitalize(String str) {
        if (str == null || str.isEmpty()) return "";
        return str.substring(0, 1).toUpperCase() + str.substring(1).toLowerCase();
    }
}
