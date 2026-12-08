package com.skillswap.userservice.dto;

import java.util.List;

public class UpdateProfileRequest {
    private String name;
    private String headline;
    private String bio;
    private String location;
    private List<String> languages;
    private String experience;
    private String availability;
    private List<String> canTeach;
    private List<String> wantsToLearn;
    private Boolean profileCompleted;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getHeadline() { return headline; }
    public void setHeadline(String headline) { this.headline = headline; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public List<String> getLanguages() { return languages; }
    public void setLanguages(List<String> languages) { this.languages = languages; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public String getAvailability() { return availability; }
    public void setAvailability(String availability) { this.availability = availability; }

    public List<String> getCanTeach() { return canTeach; }
    public void setCanTeach(List<String> canTeach) { this.canTeach = canTeach; }

    public List<String> getWantsToLearn() { return wantsToLearn; }
    public void setWantsToLearn(List<String> wantsToLearn) { this.wantsToLearn = wantsToLearn; }

    public Boolean getProfileCompleted() { return profileCompleted; }
    public void setProfileCompleted(Boolean profileCompleted) { this.profileCompleted = profileCompleted; }
}
