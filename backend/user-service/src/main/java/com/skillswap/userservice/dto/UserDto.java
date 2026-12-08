package com.skillswap.userservice.dto;

import com.skillswap.userservice.model.User;
import com.skillswap.userservice.model.UserSkill;

import java.util.Arrays;
import java.util.List;

public class UserDto {
    private Long id;
    private String name;
    private String email;
    private String initials;
    private String avatarTone;
    private String headline;
    private String bio;
    private String location;
    private List<String> languages;
    private String experience;
    private String availability;
    private Integer skillCredits;
    private Boolean profileCompleted;
    private List<String> canTeach;
    private List<String> wantsToLearn;
    private Integer compatibility;

    public static UserDto fromEntity(User user, Integer compatibility) {
        UserDto dto = new UserDto();
        dto.id = user.getId();
        dto.name = user.getName();
        dto.email = user.getEmail();
        dto.initials = user.getInitials();
        dto.avatarTone = user.getAvatarTone();
        dto.headline = user.getHeadline() != null ? user.getHeadline() : "";
        dto.bio = user.getBio() != null ? user.getBio() : "";
        dto.location = user.getLocation() != null ? user.getLocation() : "";
        dto.languages = user.getLanguages() != null && !user.getLanguages().isBlank()
                ? Arrays.stream(user.getLanguages().split(","))
                        .map(String::trim)
                        .filter(s -> !s.isEmpty())
                        .toList()
                : List.of();
        dto.experience = user.getExperience() != null ? user.getExperience() : "";
        dto.availability = user.getAvailability() != null ? user.getAvailability() : "";
        dto.skillCredits = user.getSkillCredits() != null ? user.getSkillCredits() : 0;
        dto.profileCompleted = Boolean.TRUE.equals(user.getProfileCompleted());
        dto.canTeach = user.getSkills().stream()
                .filter(s -> s.getSkillType() == UserSkill.SkillType.TEACH)
                .map(UserSkill::getSkillName)
                .toList();
        dto.wantsToLearn = user.getSkills().stream()
                .filter(s -> s.getSkillType() == UserSkill.SkillType.LEARN)
                .map(UserSkill::getSkillName)
                .toList();
        dto.compatibility = compatibility;
        return dto;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getInitials() { return initials; }
    public String getAvatarTone() { return avatarTone; }
    public String getHeadline() { return headline; }
    public String getBio() { return bio; }
    public String getLocation() { return location; }
    public List<String> getLanguages() { return languages; }
    public String getExperience() { return experience; }
    public String getAvailability() { return availability; }
    public Integer getSkillCredits() { return skillCredits; }
    public Boolean getProfileCompleted() { return profileCompleted; }
    public List<String> getCanTeach() { return canTeach; }
    public List<String> getWantsToLearn() { return wantsToLearn; }
    public Integer getCompatibility() { return compatibility; }
}
