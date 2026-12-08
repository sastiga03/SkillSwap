package com.skillswap.exchangeservice.model;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "skill_swaps")
public class SkillSwap {

    public enum Status {
        PENDING, ACCEPTED, REJECTED, COMPLETED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "from_user_id", nullable = false)
    private Long fromUserId;

    @Column(name = "from_user_name", nullable = false, length = 100)
    private String fromUserName;

    @Column(name = "from_user_initials", length = 10)
    private String fromUserInitials;

    @Column(name = "from_user_headline", length = 150)
    private String fromUserHeadline = "";

    @Column(name = "to_user_id", nullable = false)
    private Long toUserId;

    @Column(name = "to_user_name", nullable = false, length = 100)
    private String toUserName;

    @Column(name = "to_user_initials", length = 10)
    private String toUserInitials;

    @Column(name = "to_user_headline", length = 150)
    private String toUserHeadline = "";

    @Column(name = "teach_skill", nullable = false, length = 100)
    private String teachSkill;

    @Column(name = "learn_skill", nullable = false, length = 100)
    private String learnSkill;

    @Column(length = 60)
    private String language = "English";

    @Column(columnDefinition = "TEXT")
    private String note = "";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status = Status.PENDING;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    @OneToMany(mappedBy = "swap", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("weekOrder ASC")
    private List<SwapMilestone> milestones = new ArrayList<>();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getFromUserId() { return fromUserId; }
    public void setFromUserId(Long fromUserId) { this.fromUserId = fromUserId; }

    public String getFromUserName() { return fromUserName; }
    public void setFromUserName(String fromUserName) { this.fromUserName = fromUserName; }

    public String getFromUserInitials() { return fromUserInitials; }
    public void setFromUserInitials(String fromUserInitials) { this.fromUserInitials = fromUserInitials; }

    public String getFromUserHeadline() { return fromUserHeadline; }
    public void setFromUserHeadline(String fromUserHeadline) { this.fromUserHeadline = fromUserHeadline; }

    public Long getToUserId() { return toUserId; }
    public void setToUserId(Long toUserId) { this.toUserId = toUserId; }

    public String getToUserName() { return toUserName; }
    public void setToUserName(String toUserName) { this.toUserName = toUserName; }

    public String getToUserInitials() { return toUserInitials; }
    public void setToUserInitials(String toUserInitials) { this.toUserInitials = toUserInitials; }

    public String getToUserHeadline() { return toUserHeadline; }
    public void setToUserHeadline(String toUserHeadline) { this.toUserHeadline = toUserHeadline; }

    public String getTeachSkill() { return teachSkill; }
    public void setTeachSkill(String teachSkill) { this.teachSkill = teachSkill; }

    public String getLearnSkill() { return learnSkill; }
    public void setLearnSkill(String learnSkill) { this.learnSkill = learnSkill; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public List<SwapMilestone> getMilestones() { return milestones; }
    public void setMilestones(List<SwapMilestone> milestones) { this.milestones = milestones; }
}
