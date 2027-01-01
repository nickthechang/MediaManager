package com.nick.MediaTracker.external.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.nick.MediaTracker.external.dto.ExternalMediaResultDto;
import com.nick.MediaTracker.external.service.*;

@RestController
@RequestMapping("/api/external")
public class ExternalApiController {

    private final ExternalApiService externalApiService;
    private final IgdbApiService igdbApiService;

    public ExternalApiController(ExternalApiService externalApiService, IgdbApiService igdbApiService) {
        this.externalApiService = externalApiService;
        this.igdbApiService = igdbApiService;
    }

    @GetMapping("/films/search")
    public List<ExternalMediaResultDto> searchFilms(@RequestParam String query) {
        return externalApiService.searchFilms(query);
    }

    @GetMapping("/films/discover")
    public String discoverFilms(@RequestParam(defaultValue = "1") int page){
        return externalApiService.discoverFilms(page);
    }

    @GetMapping("/shows/search")
    public List<ExternalMediaResultDto> searchShows(@RequestParam String query) {
        return externalApiService.searchShows(query);
    }

    @GetMapping("/shows/discover")
    public String discoverShows(@RequestParam(defaultValue = "1") int page){
        return externalApiService.discoverShows(page);
    }

    @GetMapping("/films/{tmdbId}")
    public ExternalMediaResultDto getFilmDetails(@PathVariable Long tmdbId){
        return externalApiService.getFilmDetails(tmdbId);
    }

    @GetMapping("/shows/{tmdbId}")
    public ExternalMediaResultDto  getShowDetails(@PathVariable Long tmdbId) {
        return externalApiService.getShowDetails(tmdbId);
    }

    @GetMapping("/games/search")
    public List<ExternalMediaResultDto> searchGames(@RequestParam String query){
        return igdbApiService.searchGames(query);
    }

    @GetMapping("/games/{igdbId}")
    public ExternalMediaResultDto  getGameDetails(@PathVariable Long igdbId) {
        return igdbApiService.getGameDetails(igdbId);
    }


}