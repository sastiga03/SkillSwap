package com.skillswap.exchangeservice.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "credit_transactions")
public class CreditTransaction {

    public enum Type {
        EARNED, SPENT, BONUS
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "session_id")
    private Long sessionId;

    @Enumerated(EnumType.STRING)
    @Column(name = "tx_type", nullable = false, length = 15)
    private Type type;

    @Column(nullable = false)
    private Integer amount;

    @Column(nullable = false, length = 255)
    private String description;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant date = Instant.now();

    public CreditTransaction() {}

    public CreditTransaction(Long userId, Long sessionId, Type type, Integer amount, String description) {
        this.userId = userId;
        this.sessionId = sessionId;
        this.type = type;
        this.amount = amount;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getSessionId() { return sessionId; }
    public void setSessionId(Long sessionId) { this.sessionId = sessionId; }

    public Type getType() { return type; }
    public void setType(Type type) { this.type = type; }

    public Integer getAmount() { return amount; }
    public void setAmount(Integer amount) { this.amount = amount; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Instant getDate() { return date; }
    public void setDate(Instant date) { this.date = date; }
}
