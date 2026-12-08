package com.skillswap.userservice.controller;

import com.skillswap.userservice.dto.UpdateProfileRequest;
import com.skillswap.userservice.dto.UserDto;
import com.skillswap.userservice.model.User;
import com.skillswap.userservice.model.UserSkill;
import com.skillswap.userservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;
    private final String internalKey;

    public UserController(
            UserRepository userRepository,
            @Value("${app.internal.key}") String internalKey
    ) {
        this.userRepository = userRepository;
        this.internalKey = internalKey;
    }

    @GetMapping("/me")
    public ResponseEntity<?> getMe(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "User not found"));
        }
        return ResponseEntity.ok(Map.of("success", true, "user", UserDto.fromEntity(user, null)));
    }

    @PutMapping("/me")
    @Transactional
    public ResponseEntity<?> updateMe(Authentication auth, @RequestBody UpdateProfileRequest req) {
        Long userId = (Long) auth.getPrincipal();
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "User not found"));
        }

        if (req.getName() != null && !req.getName().isBlank()) {
            String cleanName = req.getName().trim();
            user.setName(cleanName);
            user.setInitials(AuthController.computeInitials(cleanName));
        }
        if (req.getHeadline() != null) user.setHeadline(req.getHeadline().trim());
        if (req.getBio() != null) user.setBio(req.getBio().trim());
        if (req.getLocation() != null) user.setLocation(req.getLocation().trim());
        if (req.getExperience() != null) user.setExperience(req.getExperience().trim());
        if (req.getAvailability() != null) user.setAvailability(req.getAvailability().trim());
        if (req.getLanguages() != null) {
            String joined = req.getLanguages().stream()
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .reduce((a, b) -> a + ", " + b)
                    .orElse("English");
            user.setLanguages(joined);
        }

        if (req.getCanTeach() != null || req.getWantsToLearn() != null) {
            List<String> teachList = req.getCanTeach() != null
                    ? req.getCanTeach()
                    : user.getSkills().stream()
                            .filter(s -> s.getSkillType() == UserSkill.SkillType.TEACH)
                            .map(UserSkill::getSkillName)
                            .toList();

            List<String> learnList = req.getWantsToLearn() != null
                    ? req.getWantsToLearn()
                    : user.getSkills().stream()
                            .filter(s -> s.getSkillType() == UserSkill.SkillType.LEARN)
                            .map(UserSkill::getSkillName)
                            .toList();

            user.getSkills().clear();
            Set<String> seenTeach = new HashSet<>();
            for (String s : teachList) {
                if (s != null && !s.isBlank() && seenTeach.add(s.trim().toLowerCase())) {
                    user.getSkills().add(new UserSkill(user, s.trim(), UserSkill.SkillType.TEACH));
                }
            }
            Set<String> seenLearn = new HashSet<>();
            for (String s : learnList) {
                if (s != null && !s.isBlank() && seenLearn.add(s.trim().toLowerCase())) {
                    user.getSkills().add(new UserSkill(user, s.trim(), UserSkill.SkillType.LEARN));
                }
            }
        }

        if (Boolean.TRUE.equals(req.getProfileCompleted())) {
            user.setProfileCompleted(true);
        }

        User saved = userRepository.save(user);
        return ResponseEntity.ok(Map.of("success", true, "user", UserDto.fromEntity(saved, null)));
    }

    @GetMapping("/discover")
    public ResponseEntity<?> discoverPeers(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        User currentUser = userRepository.findById(userId).orElse(null);
        if (currentUser == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "User not found"));
        }

        List<User> peers = userRepository.findByIdNotAndProfileCompletedTrue(userId);
        List<UserDto> result = peers.stream()
                .map(peer -> UserDto.fromEntity(peer, calculateCompatibility(currentUser, peer)))
                .sorted((a, b) -> Integer.compare(b.getCompatibility(), a.getCompatibility()))
                .toList();

        return ResponseEntity.ok(Map.of("success", true, "peers", result));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable Long id) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "User not found"));
        }
        return ResponseEntity.ok(Map.of("success", true, "user", UserDto.fromEntity(user, null)));
    }

    @GetMapping("/internal/{id}")
    public ResponseEntity<?> getInternalUser(
            @PathVariable Long id,
            @RequestHeader(value = "X-Internal-Key", required = false) String key
    ) {
        if (!internalKey.equals(key)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("success", false, "message", "Invalid internal key"));
        }
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "User not found"));
        }
        return ResponseEntity.ok(UserDto.fromEntity(user, null));
    }

    @PostMapping("/internal/{id}/credits")
    @Transactional
    public ResponseEntity<?> adjustCredits(
            @PathVariable Long id,
            @RequestHeader(value = "X-Internal-Key", required = false) String key,
            @RequestBody Map<String, Integer> body
    ) {
        if (!internalKey.equals(key)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("success", false, "message", "Invalid internal key"));
        }
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "User not found"));
        }

        int delta = body.getOrDefault("delta", 0);
        int nextBalance = Math.max(0, (user.getSkillCredits() != null ? user.getSkillCredits() : 0) + delta);
        user.setSkillCredits(nextBalance);
        userRepository.save(user);

        return ResponseEntity.ok(Map.of("success", true, "skillCredits", nextBalance));
    }

    private int calculateCompatibility(User current, User peer) {
        Set<String> userTeach = new HashSet<>();
        Set<String> userLearn = new HashSet<>();
        for (UserSkill s : current.getSkills()) {
            if (s.getSkillType() == UserSkill.SkillType.TEACH) userTeach.add(s.getSkillName().toLowerCase());
            if (s.getSkillType() == UserSkill.SkillType.LEARN) userLearn.add(s.getSkillName().toLowerCase());
        }

        boolean peerTeachesUserWants = peer.getSkills().stream()
                .filter(s -> s.getSkillType() == UserSkill.SkillType.TEACH)
                .anyMatch(s -> userLearn.contains(s.getSkillName().toLowerCase()));

        boolean userTeachesPeerWants = peer.getSkills().stream()
                .filter(s -> s.getSkillType() == UserSkill.SkillType.LEARN)
                .anyMatch(s -> userTeach.contains(s.getSkillName().toLowerCase()));

        Set<String> myLangs = new HashSet<>();
        if (current.getLanguages() != null) {
            for (String l : current.getLanguages().split(",")) myLangs.add(l.trim().toLowerCase());
        }
        boolean sharedLang = peer.getLanguages() != null && Arrays.stream(peer.getLanguages().split(","))
                .map(s -> s.trim().toLowerCase())
                .anyMatch(myLangs::contains);

        int score = 55;
        if (peerTeachesUserWants) score += 20;
        if (userTeachesPeerWants) score += 18;
        if (sharedLang) score += 5;
        return Math.min(98, score);
    }
}
