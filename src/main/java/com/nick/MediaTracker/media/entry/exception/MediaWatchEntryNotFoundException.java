package com.nick.MediaTracker.media.entry.exception;

import com.nick.MediaTracker.media.exception.MediaNotFoundException;

public class MediaWatchEntryNotFoundException
        extends MediaNotFoundException {

    public MediaWatchEntryNotFoundException(String message) {
        super(message);
    }
}