# Music Player (HTML + CSS + JavaScript)

A light-themed music player that lets you search real songs and choose a language.

## Features
- Built-in list of 25 popular movie songs: Tamil, Hindi, Telugu, Malayalam and English (movie, singer and a short description)
- Search any song, artist or movie name (also searches online for more)
- Language chooser: Tamil, Hindi, Telugu, Malayalam, Kannada, Punjabi, English, Korean, Spanish, Any
- Play, pause, next, previous
- Shows song title, artist, album cover and duration
- Seek progress bar, volume control and mute
- Playlist (the search results), autoplay next song, shuffle, repeat
- "Open full song" link to the full track
- Offline demo songs if there is no internet

## Run (Windows)
Open the folder, then in PowerShell:

    start index.html

Or double-click `index.html`. An internet connection is needed for search.

## Notes
- Songs are fetched from the free iTunes Search API, with Deezer as a backup (no keys needed).
- Previews are 30 seconds long. Full copyrighted songs cannot be bundled in a project.
- To add or change languages, edit the `LANGUAGES` list at the top of `player.js`.
- Offline demo songs are in `songs/`. Add more in the `DEMO_SONGS` list.

Keyboard: Space = play/pause, Shift + Left/Right = previous/next.
