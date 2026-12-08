package com.skillswap.userservice.controller;

import com.skillswap.userservice.dto.AuthRequests;
import com.skillswap.userservice.dto.UserDto;
import com.skillswap.userservice.model.User;
import com.skillswap.userservice.repository.UserRepository;
import com.skillswap.userservice.security.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final List<String> AVATAR_TONES = List.of(
            "bg-[#7652A5] text-[#FFFFFF]",
            "bg-[#B9A3D8] text-[#0E1117]",
            "bg-[#24866A]/25 text-[#6EE7B7]",
            "bg-[#D69A43]/25 text-[#FCD34D]"
    );

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthRequests.RegisterRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of(
                    "success", false,
                    "message", "An account with this email already exists. Please sign in instead."
            ));
        }

        long count = userRepository.count();
        String trimmedName = request.getName().trim();

        User user = new User();
        user.setName(trimmedName);
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setInitials(computeInitials(trimmedName));
        user.setAvatarTone(AVATAR_TONES.get((int) (count % AVATAR_TONES.size())));
        user.setProfileCompleted(false);
        user.setSkillCredits(0);

        User saved = userRepository.save(user);
        String token = jwtUtil.generateToken(saved.getId(), saved.getEmail(), saved.getName());

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "success", true,
                "token", token,
                "user", UserDto.fromEntity(saved, null)
        ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthRequests.LoginRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmailIgnoreCase(normalizedEmail).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "success", false,
                    "message", "No account found for \"" + request.getEmail().trim() + "\". Please create an account first."
            ));
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "success", false,
                    "message", "Incorrect password. Please check your password and try again."
            ));
        }

        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), user.getName());
        return ResponseEntity.ok(Map.of(
                "success", true,
                "token", token,
                "user", UserDto.fromEntity(user, null)
        ));
    }

    public static String computeInitials(String name) {
        if (name == null || name.isBlank()) return "SS";
        String[] parts = name.trim().split("\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < Math.min(2, parts.length); i++) {
            if (!parts[i].isEmpty()) {
                sb.append(Character.toUpperCase(parts[i].charAt(0)));
            }
        }
        return sb.length() > 0 ? sb.toString() : "SS";
    }
}
