package com.skillswap.exchangeservice.controller;

import com.skillswap.exchangeservice.client.UserServiceClient;
import com.skillswap.exchangeservice.model.CreditTransaction;
import com.skillswap.exchangeservice.repository.CreditTransactionRepository;
import com.skillswap.exchangeservice.security.AuthenticatedUser;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/credits")
public class CreditController {

    private final CreditTransactionRepository transactionRepository;
    private final UserServiceClient userServiceClient;

    public CreditController(CreditTransactionRepository transactionRepository,
                            UserServiceClient userServiceClient) {
        this.transactionRepository = transactionRepository;
        this.userServiceClient = userServiceClient;
    }

    @GetMapping
    public Map<String, Object> getMyCredits(@AuthenticationPrincipal AuthenticatedUser user) {
        UserServiceClient.RemoteUserSummary summary = userServiceClient.getUserById(user.getId());
        int balance = summary != null && summary.getSkillCredits() != null ? summary.getSkillCredits() : 0;

        List<CreditTransaction> txs = transactionRepository.findByUserIdOrderByIdDesc(user.getId());
        List<Map<String, Object>> txList = txs.stream().map(tx -> {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("id", tx.getId());
            map.put("sessionId", tx.getSessionId());
            map.put("type", tx.getType().name());
            map.put("amount", tx.getAmount());
            map.put("description", tx.getDescription());
            map.put("date", tx.getDate() != null ? tx.getDate().toString() : "");
            return map;
        }).toList();

        return Map.of(
                "success", true,
                "skillCredits", balance,
                "transactions", txList
        );
    }
}
