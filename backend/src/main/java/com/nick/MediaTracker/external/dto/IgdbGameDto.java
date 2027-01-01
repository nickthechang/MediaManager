package com.nick.MediaTracker.external.dto;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

@JsonIgnoreProperties(ignoreUnknown = true)
public class IgdbGameDto {
    private Long id;
    private String name;
    private String summary;
    private IgdbCoverDto cover;
    private List<IgdbNamedValueDto> genres;
    private List<IgdbNamedValueDto> platforms;

    @JsonProperty("first_release_date")
    private Long firstReleaseDate;

    public IgdbGameDto() {
    }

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

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public IgdbCoverDto getCover() {
        return cover;
    }

    public void setCover(IgdbCoverDto cover) {
        this.cover = cover;
    }

    public List<IgdbNamedValueDto> getGenres() {
        return genres;
    }

    public void setGenres(List<IgdbNamedValueDto> genres) {
        this.genres = genres;
    }

    public List<IgdbNamedValueDto> getPlatforms() {
        return platforms;
    }

    public void setPlatforms(List<IgdbNamedValueDto> platforms) {
        this.platforms = platforms;
    }

    public Long getFirstReleaseDate() {
        return firstReleaseDate;
    }

    public void setFirstReleaseDate(Long firstReleaseDate) {
        this.firstReleaseDate = firstReleaseDate;
    }
}
