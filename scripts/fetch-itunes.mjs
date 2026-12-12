import { writeFileSync } from "node:fs";

const artists = [
  ["Mỹ Tâm", "nhac-tre"],
  ["Sơn Tùng M-TP", "nhac-tre"],
  ["Hà Anh Tuấn", "nhac-tre"],
  ["Hồ Ngọc Hà", "nhac-tre"],
  ["Bích Phương", "nhac-tre"],
  ["Đen", "rap"],
  ["HIEUTHUHAI", "rap"],
  ["Lệ Quyên", "nhac-vang"],
  ["Quang Lê", "nhac-vang"],
  ["Như Quỳnh", "tru-tinh"],
  ["Khánh Ly", "tru-tinh"],
  ["BLACKPINK", "han-quoc"],
  ["IU", "han-quoc"],
  ["Taylor Swift", "au-my"],
  ["The Beatles", "au-my"],
  ["Teresa Teng", "hoa-ngu"],
];

const titles = [
  ["Für Elise", "khong-loi"],
  ["Nocturne Op. 9 No. 2", "khong-loi"],
  ["Tiến về Sài Gòn", "cach-mang"],
];

const junk =
  /nonstop|mixtape|tuyển tập|tuyen tap|tiktok|remix|nhạc trẻ|liên khúc|lien khuc|karaoke|beat|piano cover|hòa tấu|hoa tau/i;

function fold(value) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

function sql(value) {
  return `'${String(value).normalize("NFC").replaceAll("'", "''")}'`;
}

function hue(slug) {
  let n = 0;
  for (const ch of slug) n = (n * 33 + ch.charCodeAt(0)) % 360;
  return n;
}

async function search(term, artistTerm) {
  const url = new URL("https://itunes.apple.com/search");
  url.searchParams.set("term", term);
  url.searchParams.set("entity", "song");
  url.searchParams.set("country", "vn");
  url.searchParams.set("limit", "15");
  if (artistTerm) url.searchParams.set("attribute", "artistTerm");
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${term}`);
  const json = await res.json();
  return json.results ?? [];
}

function keep(track) {
  if (!track.previewUrl || !track.trackName || !track.artistName) return false;
  const ms = track.trackTimeMillis ?? 0;
  if (ms < 60_000 || ms > 480_000) return false;
  if (junk.test(track.trackName) || junk.test(track.collectionName ?? "")) return false;
  return true;
}

const picked = [];
const seen = new Set();

for (const [name, genre] of artists) {
  const rows = (await search(name, true)).filter(keep).slice(0, 3);
  for (const track of rows) {
    if (seen.has(track.trackId)) continue;
    seen.add(track.trackId);
    picked.push({ track, genre });
  }
}

for (const [name, genre] of titles) {
  const rows = (await search(name, false)).filter(keep).slice(0, 1);
  for (const track of rows) {
    if (seen.has(track.trackId)) continue;
    seen.add(track.trackId);
    picked.push({ track, genre });
  }
}

const artistMap = new Map();
const albumMap = new Map();
const songs = [];

for (const { track, genre } of picked) {
  const artistName = track.artistName;
  const artistSlug = fold(artistName) || `artist-${track.artistId}`;
  if (!artistMap.has(artistSlug)) {
    artistMap.set(artistSlug, { slug: artistSlug, name: artistName });
  }
  const albumTitle = track.collectionName || track.trackName;
  const albumSlug = `${fold(albumTitle) || "album"}-${track.collectionId ?? track.trackId}`.slice(0, 64);
  if (!albumMap.has(albumSlug)) {
    albumMap.set(albumSlug, {
      slug: albumSlug,
      title: albumTitle,
      artistSlug,
      year: Number((track.releaseDate ?? "2000").slice(0, 4)) || 2000,
      hue: hue(albumSlug),
    });
  }
  const base = fold(track.trackName) || "bai";
  songs.push({
    slug: `${base}-${track.trackId}`.slice(0, 72),
    title: track.trackName,
    artistSlug,
    albumSlug,
    genre,
    year: Number((track.releaseDate ?? "2000").slice(0, 4)) || 2000,
    duration: Math.round((track.trackTimeMillis ?? 0) / 1000),
    file: track.previewUrl,
    trackNo: albumMap.get(albumSlug).count ?? 0,
  });
  albumMap.get(albumSlug).count = (albumMap.get(albumSlug).count ?? 0) + 1;
}

const featured = new Set([
  "my-tam",
  "son-tung-m-tp",
  "ha-anh-tuan",
  "le-quyen",
  "den",
]);

const byGenre = new Map();
for (const song of songs) {
  const list = byGenre.get(song.genre) ?? [];
  list.push(song.slug);
  byGenre.set(song.genre, list);
}

const playlists = [
  ["nhac-tre-hom-nay", "Nhạc trẻ", "Bài nhạc trẻ đang có trên Apple Music.", 332, byGenre.get("nhac-tre") ?? []],
  ["tru-tinh-vang", "Trữ tình - nhạc vàng", "Trữ tình và nhạc vàng.", 28, [...(byGenre.get("tru-tinh") ?? []), ...(byGenre.get("nhac-vang") ?? [])]],
  ["rap-viet", "Rap", "Rap Việt.", 312, byGenre.get("rap") ?? []],
  ["quoc-te", "Âu Mỹ - Hàn - Hoa", "Nhạc ngoại.", 222, [...(byGenre.get("au-my") ?? []), ...(byGenre.get("han-quoc") ?? []), ...(byGenre.get("hoa-ngu") ?? [])]],
  ["khong-loi", "Không lời", "Khí nhạc.", 168, [...(byGenre.get("khong-loi") ?? []), ...(byGenre.get("cach-mang") ?? [])]],
].filter((item) => item[4].length);

let out = `-- Thay catalog demo bằng bài lấy từ iTunes Search (preview 30 giây).
-- Chạy trong SQL Editor. Không đè bảng posts / genres.

delete from public.playlist_songs;
delete from public.songs;
delete from public.playlists;
delete from public.albums;
delete from public.artists;

insert into public.artists (slug, name, bio, featured) values
${[...artistMap.values()]
  .map(
    (artist) =>
      `  (${sql(artist.slug)}, ${sql(artist.name)}, '', ${featured.has(artist.slug)})`,
  )
  .join(",\n")}
on conflict (slug) do update set name = excluded.name, featured = excluded.featured;

insert into public.albums (slug, title, artist_id, year, hue)
select v.slug, v.title, a.id, v.year, v.hue
from (
  values
${[...albumMap.values()]
  .map(
    (album) =>
      `    (${sql(album.slug)}, ${sql(album.title)}, ${sql(album.artistSlug)}, ${album.year}, ${album.hue})`,
  )
  .join(",\n")}
) as v(slug, title, artist_slug, year, hue)
join public.artists a on a.slug = v.artist_slug
on conflict (slug) do update set title = excluded.title, year = excluded.year, hue = excluded.hue;

insert into public.songs (slug, title, artist_id, album_id, genre_id, year, duration, plays, track_no, file)
select v.slug, v.title, a.id, al.id, g.id, v.year, v.duration, 0, v.track_no, v.file
from (
  values
${songs
  .map(
    (song) =>
      `    (${sql(song.slug)}, ${sql(song.title)}, ${sql(song.artistSlug)}, ${sql(song.albumSlug)}, ${sql(song.genre)}, ${song.year}, ${song.duration}, ${song.trackNo}, ${sql(song.file)})`,
  )
  .join(",\n")}
) as v(slug, title, artist_slug, album_slug, genre_slug, year, duration, track_no, file)
join public.artists a on a.slug = v.artist_slug
join public.albums al on al.slug = v.album_slug
join public.genres g on g.slug = v.genre_slug
on conflict (slug) do update set
  title = excluded.title,
  file = excluded.file,
  year = excluded.year,
  duration = excluded.duration;

insert into public.playlists (slug, title, blurb, hue, position) values
${playlists
  .map(
    (playlist, index) =>
      `  (${sql(playlist[0])}, ${sql(playlist[1])}, ${sql(playlist[2])}, ${playlist[3]}, ${index + 1})`,
  )
  .join(",\n")}
on conflict (slug) do update set title = excluded.title, blurb = excluded.blurb, hue = excluded.hue, position = excluded.position;

insert into public.playlist_songs (playlist_id, song_id, position)
select p.id, s.id, v.pos
from (
  values
${playlists
  .flatMap((playlist) =>
    playlist[4].map(
      (songSlug, index) => `    (${sql(playlist[0])}, ${sql(songSlug)}, ${index})`,
    ),
  )
  .join(",\n")}
) as v(playlist_slug, song_slug, pos)
join public.playlists p on p.slug = v.playlist_slug
join public.songs s on s.slug = v.song_slug
on conflict do nothing;
`;

writeFileSync(new URL("../supabase/real-catalog.sql", import.meta.url), out);
console.log(
  `artists ${artistMap.size} albums ${albumMap.size} songs ${songs.length} playlists ${playlists.length}`,
);
console.log(songs.map((song) => `${song.genre}\t${song.title}`).join("\n"));
