package com.nick.MediaTracker.external.service;

import com.nick.MediaTracker.external.dto.IgdbTokenResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import java.time.Instant;


@Service
public class IgdbAuthService {
    private final RestTemplate restTemplate;
    private final String clientId;
    private final String clientSecret;

    private String cachedAccessToken;
    private Instant tokenExpiresAt;

    public IgdbAuthService(
            RestTemplate restTemplate,
            @Value("${igdb.client-id}") String clientId,
            @Value("${igdb.client-secret}") String clientSecret) {
        this.restTemplate = restTemplate;
        this.clientId = clientId;
        this.clientSecret = clientSecret;
    }

    public synchronized String getAccessToken() {

        if (cachedAccessToken != null
                && tokenExpiresAt != null
                && Instant.now().isBefore(tokenExpiresAt)) {
            return cachedAccessToken;
        }

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        MultiValueMap<String, String> body = new LinkedMultiValueMap<>();
        body.add("client_id", clientId);
        body.add("client_secret", clientSecret);
        body.add("grant_type", "client_credentials");

        HttpEntity<MultiValueMap<String, String>> request =
                new HttpEntity<>(body, headers);

        IgdbTokenResponse response = restTemplate.postForObject(
                "https://id.twitch.tv/oauth2/token",
                request,
                IgdbTokenResponse.class
        );

        if (response == null
                || response.getAccessToken() == null
                || response.getExpiresIn() == null) {
            throw new IllegalStateException("Could not obtain IGDB access token");
        }

        cachedAccessToken = response.getAccessToken();

        long safeLifetime = Math.max(response.getExpiresIn() - 60, 0);

        tokenExpiresAt = Instant.now().plusSeconds(safeLifetime);

        return cachedAccessToken;
    }
}
