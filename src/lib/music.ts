export type Genre = { slug: string; name: string };

export type Artist = {
  slug: string;
  name: string;
  bio: string;
  featured: boolean;
};

export type Album = {
  slug: string;
  title: string;
  artistSlug: string;
  year: number;
  hue: number;
  songSlugs: string[];
};

export type Playlist = {
  slug: string;
  title: string;
  blurb: string;
  hue: number;
  songSlugs: string[];
};

export type Song = {
  slug: string;
  title: string;
  artistSlug: string;
  albumSlug: string;
  genreSlug: string;
  year: number;
  duration: number;
  plays: number;
  /** Đường dẫn trong `public`, ví dụ `/audio/uoc-gi.mp3`. Bỏ trống = player chạy demo. */
  file?: string;
};

export type SongRow = Song & { artistName: string };

export type Music = {
  genres: Genre[];
  artists: Artist[];
  albums: Album[];
  playlists: Playlist[];
  songs: SongRow[];
};

export const emptyMusic: Music = {
  genres: [],
  artists: [],
  albums: [],
  playlists: [],
  songs: [],
};

export function getSong(music: Music, slug: string): SongRow | undefined {
  return music.songs.find((song) => song.slug === slug);
}

export function getArtist(music: Music, slug: string): Artist | undefined {
  return music.artists.find((artist) => artist.slug === slug);
}

export function getAlbum(music: Music, slug: string): Album | undefined {
  return music.albums.find((album) => album.slug === slug);
}

export function getGenre(music: Music, slug: string): Genre | undefined {
  return music.genres.find((genre) => genre.slug === slug);
}

export function getPlaylist(music: Music, slug: string): Playlist | undefined {
  return music.playlists.find((playlist) => playlist.slug === slug);
}

export function albumSongs(music: Music, album: Album): SongRow[] {
  const bySlug = new Map(music.songs.map((song) => [song.slug, song]));
  return album.songSlugs
    .map((slug) => bySlug.get(slug))
    .filter((song): song is SongRow => Boolean(song));
}

export function playlistSongs(music: Music, playlist: Playlist): SongRow[] {
  const bySlug = new Map(music.songs.map((song) => [song.slug, song]));
  return playlist.songSlugs
    .map((slug) => bySlug.get(slug))
    .filter((song): song is SongRow => Boolean(song));
}

export function playlistsOf(music: Music, songSlug: string): Playlist[] {
  return music.playlists.filter((playlist) =>
    playlist.songSlugs.includes(songSlug),
  );
}

export function songsByArtist(music: Music, slug: string): SongRow[] {
  return music.songs.filter((song) => song.artistSlug === slug);
}

export function songsByGenre(music: Music, slug: string): SongRow[] {
  return music.songs
    .filter((song) => song.genreSlug === slug)
    .sort((a, b) => b.plays - a.plays);
}

export function topSongs(music: Music, limit = 10): SongRow[] {
  return [...music.songs].sort((a, b) => b.plays - a.plays).slice(0, limit);
}

export function newestSongs(music: Music, limit = 12): SongRow[] {
  return [...music.songs]
    .sort((a, b) => b.year - a.year || b.plays - a.plays)
    .slice(0, limit);
}

export function hotAlbums(music: Music, limit = 4): Album[] {
  const plays = (album: Album) =>
    albumSongs(music, album).reduce((sum, song) => sum + song.plays, 0);
  return [...music.albums].sort((a, b) => plays(b) - plays(a)).slice(0, limit);
}

function fold(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

export type SongQuery = {
  genre?: string;
  artist?: string;
  playlist?: string;
};

export function searchSongs(
  music: Music,
  query: string,
  filters: SongQuery = {},
): SongRow[] {
  const needle = fold(query.trim());
  const picked = filters.playlist
    ? new Set(
        music.playlists.find((item) => item.slug === filters.playlist)
          ?.songSlugs ?? [],
      )
    : null;

  return music.songs
    .filter((song) => {
      if (filters.genre && song.genreSlug !== filters.genre) return false;
      if (filters.artist && song.artistSlug !== filters.artist) return false;
      if (picked && !picked.has(song.slug)) return false;
      if (!needle) return true;
      return fold(`${song.title} ${song.artistName}`).includes(needle);
    })
    .sort((a, b) => b.plays - a.plays);
}

export const topNav: { href: string; label: string; exact?: boolean }[] = [
  { href: "/", label: "Trang chủ", exact: true },
  { href: "/bxh", label: "Bảng xếp hạng" },
  { href: "/nhac-moi", label: "Nhạc mới" },
  { href: "/the-loai", label: "Thể loại" },
  { href: "/album", label: "Album" },
  { href: "/ca-si", label: "Ca sĩ" },
  { href: "/playlist", label: "Playlist" },
  { href: "/bai-viet", label: "Bài viết" },
  { href: "/karaoke", label: "Karaoke" },
];
