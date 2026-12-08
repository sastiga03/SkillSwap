package com.skillswap.exchangeservice.model;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "conversations")
public class Conversation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user1_id", nullable = false)
    private Long user1Id;

    @Column(name = "user1_name", nullable = false, length = 100)
    private String user1Name;

    @Column(name = "user1_initials", length = 10)
    private String user1Initials;

    @Column(name = "user1_headline", length = 150)
    private String user1Headline = "";

    @Column(name = "user2_id", nullable = false)
    private Long user2Id;

    @Column(name = "user2_name", nullable = false, length = 100)
    private String user2Name;

    @Column(name = "user2_initials", length = 10)
    private String user2Initials;

    @Column(name = "user2_headline", length = 150)
    private String user2Headline = "";

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    @OneToMany(mappedBy = "conversation", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("createdAt ASC")
    private List<ChatMessage> messages = new ArrayList<>();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUser1Id() { return user1Id; }
    public void setUser1Id(Long user1Id) { this.user1Id = user1Id; }

    public String getUser1Name() { return user1Name; }
    public void setUser1Name(String user1Name) { this.user1Name = user1Name; }

    public String getUser1Initials() { return user1Initials; }
    public void setUser1Initials(String user1Initials) { this.user1Initials = user1Initials; }

    public String getUser1Headline() { return user1Headline; }
    public void setUser1Headline(String user1Headline) { this.user1Headline = user1Headline; }

    public Long getUser2Id() { return user2Id; }
    public void setUser2Id(Long user2Id) { this.user2Id = user2Id; }

    public String getUser2Name() { return user2Name; }
    public void setUser2Name(String user2Name) { this.user2Name = user2Name; }

    public String getUser2Initials() { return user2Initials; }
    public void setUser2Initials(String user2Initials) { this.user2Initials = user2Initials; }

    public String getUser2Headline() { return user2Headline; }
    public void setUser2Headline(String user2Headline) { this.user2Headline = user2Headline; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    public List<ChatMessage> getMessages() { return messages; }
    public void setMessages(List<ChatMessage> messages) { this.messages = messages; }
}
