package com.nick.MediaTracker.external.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ExternalMediaPageDto {

    private final int page;

    @JsonProperty("total_pages")
    private final int totalPages;

    @JsonProperty("total_results")
    private final long totalResults;

    private final List<ExternalMediaResultDto> results;

    public ExternalMediaPageDto(
            int page,
            int totalPages,
            long totalResults,
            List<ExternalMediaResultDto> results) {

        this.page = page;
        this.totalPages = totalPages;
        this.totalResults = totalResults;
        this.results = results;
    }

    public int getPage() {
        return page;
    }

    public int getTotalPages() {
        return totalPages;
    }

    public long getTotalResults() {
        return totalResults;
    }

    public List<ExternalMediaResultDto> getResults() {
        return results;
    }
}