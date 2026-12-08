package com.skillswap.exchangeservice.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "swap_milestones")
public class SwapMilestone {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "swap_id", nullable = false)
    private SkillSwap swap;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false)
    private Boolean completed = false;

    @Column(name = "week_order", nullable = false)
    private Integer weekOrder;

    public SwapMilestone() {}

    public SwapMilestone(SkillSwap swap, String title, Integer weekOrder) {
        this.swap = swap;
        this.title = title;
        this.weekOrder = weekOrder;
        this.completed = false;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public SkillSwap getSwap() { return swap; }
    public void setSwap(SkillSwap swap) { this.swap = swap; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }

    public Integer getWeekOrder() { return weekOrder; }
    public void setWeekOrder(Integer weekOrder) { this.weekOrder = weekOrder; }
}
