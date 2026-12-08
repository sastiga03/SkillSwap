package com.skillswap.exchangeservice.controller;

import com.skillswap.exchangeservice.client.UserServiceClient;
import com.skillswap.exchangeservice.model.ChatMessage;
import com.skillswap.exchangeservice.model.Conversation;
import com.skillswap.exchangeservice.model.Notification;
import com.skillswap.exchangeservice.repository.ConversationRepository;
import com.skillswap.exchangeservice.repository.NotificationRepository;
import com.skillswap.exchangeservice.security.AuthenticatedUser;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final ConversationRepository conversationRepository;
    private final NotificationRepository notificationRepository;
    private final UserServiceClient userServiceClient;

    public MessageController(ConversationRepository conversationRepository,
                             NotificationRepository notificationRepository,
                             UserServiceClient userServiceClient) {
        this.conversationRepository = conversationRepository;
        this.notificationRepository = notificationRepository;
        this.userServiceClient = userServiceClient;
    }

    @GetMapping("/conversations")
    public Map<String, Object> getConversations(@AuthenticationPrincipal AuthenticatedUser user) {
        List<Conversation> conversations = conversationRepository.findAllByUserId(user.getId());
        List<Map<String, Object>> result = conversations.stream()
                .map(c -> toConversationResponse(c, user.getId()))
                .toList();
        return Map.of("success", true, "conversations", result);
    }

    @PostMapping("/conversations/start")
    public Map<String, Object> startConversation(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestBody Map<String, Object> body) {
        Long partnerId = parseLong(body.get("partnerId"));
        if (partnerId == null || partnerId.equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Valid partnerId is required");
        }

        Optional<Conversation> existing = conversationRepository.findBetweenUsers(user.getId(), partnerId);
        if (existing.isPresent()) {
            return Map.of("success", true, "conversation", toConversationResponse(existing.get(), user.getId()));
        }

        UserServiceClient.RemoteUserSummary me = userServiceClient.getUserById(user.getId());
        UserServiceClient.RemoteUserSummary partner = userServiceClient.getUserById(partnerId);
        if (partner == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Partner not found");
        }

        Conversation convo = new Conversation();
        convo.setUser1Id(user.getId());
        convo.setUser1Name(me != null ? me.getName() : user.getName());
        convo.setUser1Initials(me != null ? me.getInitials() : "U");
        convo.setUser1Headline(me != null ? me.getHeadline() : "");
        convo.setUser2Id(partnerId);
        convo.setUser2Name(partner.getName());
        convo.setUser2Initials(partner.getInitials());
        convo.setUser2Headline(partner.getHeadline() != null ? partner.getHeadline() : "");
        convo.setUpdatedAt(Instant.now());

        Conversation saved = conversationRepository.save(convo);
        return Map.of("success", true, "conversation", toConversationResponse(saved, user.getId()));
    }

    @PostMapping("/conversations/{conversationId}/send")
    public Map<String, Object> sendMessage(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long conversationId,
            @RequestBody Map<String, Object> body) {
        Conversation convo = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Conversation not found"));

        if (!convo.getUser1Id().equals(user.getId()) && !convo.getUser2Id().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized for this conversation");
        }

        String text = body.get("text") != null ? body.get("text").toString().trim() : "";
        if (text.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Message text is required");
        }

        ChatMessage msg = new ChatMessage();
        msg.setConversation(convo);
        msg.setSenderId(user.getId());
        msg.setSenderName(user.getName());
        msg.setText(text);
        convo.getMessages().add(msg);
        convo.setUpdatedAt(Instant.now());

        Conversation saved = conversationRepository.save(convo);

        Long recipientId = convo.getUser1Id().equals(user.getId()) ? convo.getUser2Id() : convo.getUser1Id();
        Notification notif = new Notification();
        notif.setUserId(recipientId);
        notif.setType("MESSAGE");
        notif.setTitle("New Message from " + user.getName());
        notif.setMessage(text.length() > 90 ? text.substring(0, 87) + "..." : text);
        notif.setLink("/dashboard/messages");
        notificationRepository.save(notif);

        return Map.of("success", true, "conversation", toConversationResponse(saved, user.getId()));
    }

    private Map<String, Object> toConversationResponse(Conversation convo, Long viewerId) {
        boolean isUser1 = convo.getUser1Id().equals(viewerId);
        Long partnerId = isUser1 ? convo.getUser2Id() : convo.getUser1Id();
        String partnerName = isUser1 ? convo.getUser2Name() : convo.getUser1Name();
        String partnerInitials = isUser1 ? convo.getUser2Initials() : convo.getUser1Initials();
        String partnerHeadline = isUser1 ? convo.getUser2Headline() : convo.getUser1Headline();

        List<Map<String, Object>> msgList = convo.getMessages().stream()
                .sorted(Comparator.comparing(ChatMessage::getId))
                .map(m -> {
                    Map<String, Object> mMap = new LinkedHashMap<>();
                    mMap.put("id", m.getId());
                    mMap.put("senderId", m.getSenderId());
                    mMap.put("senderName", m.getSenderName());
                    mMap.put("text", m.getText());
                    mMap.put("isMine", m.getSenderId().equals(viewerId));
                    mMap.put("createdAt", m.getCreatedAt() != null ? m.getCreatedAt().toString() : "");
                    return mMap;
                })
                .toList();

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", convo.getId());
        map.put("partnerId", partnerId);
        map.put("partnerName", partnerName);
        map.put("partnerInitials", partnerInitials);
        map.put("partnerHeadline", partnerHeadline != null ? partnerHeadline : "");
        map.put("partnerRole", partnerHeadline != null && !partnerHeadline.isEmpty() ? partnerHeadline : "SkillSwap Member");
        map.put("unreadCount", 0);
        map.put("updatedAt", convo.getUpdatedAt() != null ? convo.getUpdatedAt().toString() : "");
        map.put("messages", msgList);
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
}
