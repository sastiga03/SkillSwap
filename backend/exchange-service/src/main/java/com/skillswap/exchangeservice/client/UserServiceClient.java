package com.skillswap.exchangeservice.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Component
public class UserServiceClient {

    private final RestClient restClient;
    private final String internalKey;

    public UserServiceClient(
            @Value("${app.user-service.url:http://localhost:8081}") String userServiceUrl,
            @Value("${app.internal.key:skillswap-internal-sync-2026}") String internalKey) {
        this.restClient = RestClient.builder()
                .baseUrl(userServiceUrl)
                .build();
        this.internalKey = internalKey;
    }

    public RemoteUserSummary getUserById(Long userId) {
        return restClient.get()
                .uri("/api/users/internal/{id}", userId)
                .header("X-Internal-Key", internalKey)
                .retrieve()
                .body(RemoteUserSummary.class);
    }

    public Integer adjustCredits(Long userId, int delta) {
        Map<String, Object> response = restClient.post()
                .uri("/api/users/internal/{id}/credits", userId)
                .header("X-Internal-Key", internalKey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of("delta", delta))
                .retrieve()
                .body(new ParameterizedTypeReference<>() {});
        if (response != null && response.get("skillCredits") instanceof Number num) {
            return num.intValue();
        }
        return null;
    }

    public static class RemoteUserSummary {
        private Long id;
        private String name;
        private String initials;
        private String headline;
        private Integer skillCredits;

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getInitials() {
            return initials;
        }

        public void setInitials(String initials) {
            this.initials = initials;
        }

        public String getHeadline() {
            return headline;
        }

        public void setHeadline(String headline) {
            this.headline = headline;
        }

        public Integer getSkillCredits() {
            return skillCredits;
        }

        public void setSkillCredits(Integer skillCredits) {
            this.skillCredits = skillCredits;
        }
    }
}
