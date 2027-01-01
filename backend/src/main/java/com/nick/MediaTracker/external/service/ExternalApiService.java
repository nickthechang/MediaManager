package com.nick.MediaTracker.external.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.List;

import com.nick.MediaTracker.external.dto.ExternalMediaResultDto;
import com.nick.MediaTracker.external.dto.TmdbSearchResponseDto;
import com.nick.MediaTracker.external.dto.TmdbShowDetailsDto;
import com.nick.MediaTracker.external.mapper.TmdbMediaMapper;
import com.nick.MediaTracker.external.dto.TmdbMovieDetailsDto;
import com.nick.MediaTracker.external.dto.TmdbShowSearchResponseDto;


@Service
public class ExternalApiService {

    private final RestTemplate restTemplate;
    private final TmdbMediaMapper tmdbMediaMapper;

    @Value("${tmdb.api.key}")
    private String apiKey;

    public ExternalApiService(RestTemplate restTemplate, TmdbMediaMapper tmdbMediaMapper){
        this.restTemplate = restTemplate;
        this.tmdbMediaMapper = tmdbMediaMapper;
    }

    public List<ExternalMediaResultDto> searchFilms(String query) {

        String url = UriComponentsBuilder
            .fromHttpUrl("https://api.themoviedb.org/3/search/movie")
            .queryParam("api_key", apiKey)
            .queryParam("query", query)
            .toUriString();

        TmdbSearchResponseDto response =
                restTemplate.getForObject(url, TmdbSearchResponseDto.class);

        if (response == null || response.getResults() == null) {
            return List.of();
        }

        return response.getResults()
            .stream()
            .map(tmdbMediaMapper::toExternalResult)
            .toList();
    }

    public String discoverFilms(int page){
        String url = UriComponentsBuilder
            .fromHttpUrl("https://api.themoviedb.org/3/discover/movie")
            .queryParam("api_key", apiKey)
            .queryParam("page", page)
            .queryParam("sort_by", "popularity.desc")
            .toUriString();
        return restTemplate.getForObject(url,String.class);
        }

    public List<ExternalMediaResultDto> searchShows(String query) {

        String url = UriComponentsBuilder
            .fromHttpUrl("https://api.themoviedb.org/3/search/tv")
            .queryParam("api_key", apiKey)
            .queryParam("query", query)
            .toUriString();

        TmdbShowSearchResponseDto response =
                restTemplate.getForObject(
                        url,
                        TmdbShowSearchResponseDto.class
                );

        if (response == null || response.getResults() == null) {
            return List.of();
        }

        return response.getResults()
            .stream()
            .map(tmdbMediaMapper::toExternalResult)
            .toList();
    }

    public String discoverShows(int page){
        String url = UriComponentsBuilder
            .fromHttpUrl("https://api.themoviedb.org/3/discover/tv")
            .queryParam("api_key", apiKey)
            .queryParam("page", page)
            .queryParam("sort_by", "popularity.desc")
            .toUriString();
        return restTemplate.getForObject(url,String.class);
    }

    public ExternalMediaResultDto getFilmDetails(Long tmdbId) {
        String url = UriComponentsBuilder
            .fromHttpUrl("https://api.themoviedb.org/3/movie/" + tmdbId)
            .queryParam("api_key", apiKey)
            .toUriString();

        TmdbMovieDetailsDto movie =
                restTemplate.getForObject(url, TmdbMovieDetailsDto.class);

        if (movie == null) {
            return null;
        }

        return tmdbMediaMapper.toExternalResult(movie);
    }

    public ExternalMediaResultDto getShowDetails(Long tmdbId) {
        String url = UriComponentsBuilder
            .fromHttpUrl("https://api.themoviedb.org/3/tv/" + tmdbId)
            .queryParam("api_key", apiKey)
            .toUriString();

        TmdbShowDetailsDto show =
                restTemplate.getForObject(url, TmdbShowDetailsDto.class);

        if (show == null) {
            return null;
        }

        return tmdbMediaMapper.toExternalResult(show);
    }

    

    
    
}