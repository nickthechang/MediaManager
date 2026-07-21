package com.nick.MediaTracker.external.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.List;

import com.nick.MediaTracker.external.dto.ExternalMediaResultDto;
import com.nick.MediaTracker.external.dto.IgdbGameDto;
import com.nick.MediaTracker.external.mapper.IgdbMediaMapper;

@Service
public class IgdbApiService {
    private final RestTemplate restTemplate;
    private final IgdbAuthService igdbAuthService;
    private final IgdbMediaMapper igdbMediaMapper;
    private final String clientId;

    public IgdbApiService( RestTemplate restTemplate, IgdbAuthService igdbAuthService, IgdbMediaMapper igdbMediaMapper, @Value("${igdb.client-id}") String clientId) {
        this.restTemplate = restTemplate;
        this.igdbAuthService = igdbAuthService;
        this.igdbMediaMapper = igdbMediaMapper;
        this.clientId = clientId;
    }

    public List<ExternalMediaResultDto> searchGames(String query) {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Client-ID", clientId);
        headers.setBearerAuth(igdbAuthService.getAccessToken());
        headers.setContentType(MediaType.TEXT_PLAIN);

        String requestBody = """
                search "%s";
                fields id,name,summary,first_release_date,
                       cover.url,genres.name,platforms.name;
                limit 20;
                """.formatted(query);

        HttpEntity<String> request =
                new HttpEntity<>(requestBody, headers);

        ResponseEntity<IgdbGameDto[]> response = restTemplate.exchange(
                "https://api.igdb.com/v4/games",
                HttpMethod.POST,
                request,
                IgdbGameDto[].class
        );

        IgdbGameDto[] games = response.getBody();

        if (games == null) {
                return List.of();
        }

        return Arrays.stream(games)
                .map(igdbMediaMapper::toExternalResult)
                .toList();
    }

    public ExternalMediaResultDto  getGameDetails(Long igdbId) {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Client-ID", clientId);
        headers.setBearerAuth(igdbAuthService.getAccessToken());
        headers.setContentType(MediaType.TEXT_PLAIN);

        String requestBody = """
                fields id,name,summary,first_release_date,
                    cover.url,genres.name,platforms.name;
                where id = %d;
                limit 1;
                """.formatted(igdbId);

        HttpEntity<String> request =
                new HttpEntity<>(requestBody, headers);

        ResponseEntity<IgdbGameDto[]> response = restTemplate.exchange(
                "https://api.igdb.com/v4/games",
                HttpMethod.POST,
                request,
                IgdbGameDto[].class
        );

        IgdbGameDto[] games = response.getBody();

        if (games == null || games.length == 0) {
                return null;
        }

        return igdbMediaMapper.toExternalResult(games[0]);
        }
}
