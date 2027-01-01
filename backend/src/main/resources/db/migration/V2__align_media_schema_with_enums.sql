ALTER TABLE media
    DROP CONSTRAINT IF EXISTS media_media_type_check;

UPDATE media
SET media_type = 'FILM'
WHERE media_type = 'MOVIE';

UPDATE media
SET media_type = 'GAME'
WHERE media_type = 'VIDEOGAME';

ALTER TABLE media
    ADD CONSTRAINT media_media_type_check
    CHECK (media_type IN ('FILM', 'SHOW', 'GAME', 'BOOK', 'COMIC', 'ALBUM'));

ALTER TABLE media
    ALTER COLUMN rating DROP NOT NULL;

ALTER TABLE media
    ALTER COLUMN overview TYPE TEXT;
