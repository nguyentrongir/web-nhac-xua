create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  body text,
  youtube_url text not null,
  published_at timestamptz default now(),
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;

drop policy if exists "public read posts" on public.posts;
create policy "public read posts"
  on public.posts
  for select
  to anon, authenticated
  using (published_at is not null and published_at <= now());

alter table public.posts add column if not exists artist text;
alter table public.posts add column if not exists genre text;
alter table public.posts add column if not exists plays int not null default 0;

create or replace function public.bump_play(post_slug text)
returns void
language sql
security definer
set search_path = public
as $$
  update public.posts
  set plays = plays + 1
  where slug = post_slug;
$$;

grant execute on function public.bump_play(text) to anon, authenticated;

-- Thêm bài trong Table Editor, hoặc bỏ comment và đổi link:
-- insert into public.posts (slug, title, excerpt, body, youtube_url)
-- values (
--   'ten-bai',
--   'Tên bài',
--   'Mô tả ngắn',
--   'Nội dung bài viết.',
--   'https://www.youtube.com/watch?v=VIDEO_ID'
-- );

-- Nhạc: quản lý trong Table Editor.
-- Bài hát chọn thể loại / ca sĩ / album bằng khóa ngoại.
-- Gắn playlist bằng dòng trong playlist_songs (một bài, nhiều playlist).

create table if not exists public.genres (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  position int not null default 0
);

create table if not exists public.artists (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  bio text not null default '',
  featured boolean not null default false
);

create table if not exists public.albums (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  artist_id uuid references public.artists (id) on delete set null,
  year int not null,
  hue int not null default 200
);

create table if not exists public.songs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  artist_id uuid not null references public.artists (id),
  album_id uuid references public.albums (id) on delete set null,
  genre_id uuid not null references public.genres (id),
  year int not null,
  duration int not null,
  plays int not null default 0,
  track_no int not null default 0,
  file text
);

create table if not exists public.playlists (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  blurb text not null default '',
  hue int not null default 200,
  position int not null default 0
);

create table if not exists public.playlist_songs (
  playlist_id uuid not null references public.playlists (id) on delete cascade,
  song_id uuid not null references public.songs (id) on delete cascade,
  position int not null default 0,
  primary key (playlist_id, song_id)
);

alter table public.genres enable row level security;
alter table public.artists enable row level security;
alter table public.albums enable row level security;
alter table public.songs enable row level security;
alter table public.playlists enable row level security;
alter table public.playlist_songs enable row level security;

drop policy if exists "public read genres" on public.genres;
create policy "public read genres" on public.genres for select to anon, authenticated using (true);
drop policy if exists "public read artists" on public.artists;
create policy "public read artists" on public.artists for select to anon, authenticated using (true);
drop policy if exists "public read albums" on public.albums;
create policy "public read albums" on public.albums for select to anon, authenticated using (true);
drop policy if exists "public read songs" on public.songs;
create policy "public read songs" on public.songs for select to anon, authenticated using (true);
drop policy if exists "public read playlists" on public.playlists;
create policy "public read playlists" on public.playlists for select to anon, authenticated using (true);
drop policy if exists "public read playlist_songs" on public.playlist_songs;
create policy "public read playlist_songs" on public.playlist_songs for select to anon, authenticated using (true);

insert into public.genres (slug, name, position) values
  ('nhac-tre', 'Nhạc trẻ', 1),
  ('tru-tinh', 'Nhạc trữ tình', 2),
  ('nhac-vang', 'Nhạc vàng', 3),
  ('cach-mang', 'Nhạc cách mạng', 4),
  ('khong-loi', 'Nhạc không lời', 5),
  ('au-my', 'Nhạc Âu Mỹ', 6),
  ('han-quoc', 'Nhạc Hàn Quốc', 7),
  ('hoa-ngu', 'Nhạc Hoa', 8),
  ('remix', 'Remix - Dance', 9),
  ('rap', 'Rap Việt', 10)
on conflict (slug) do nothing;

insert into public.artists (slug, name, bio, featured) values
  ('my-tam', 'Mỹ Tâm', 'Giọng nữ chiếm sóng các web nhạc Việt đầu những năm 2000.', true),
  ('lam-truong', 'Lam Trường', 'Nhạc trẻ sân khấu, hay đứng top nghe nhiều trên các portal.', false),
  ('dan-truong', 'Đan Trường', 'Giọng nam nhạc trẻ, album nào ra cũng có bản nghe online.', true),
  ('wanbi', 'Wanbi Tuấn Anh', 'Nhạc trẻ cuối thập niên, lời hát ngắn, giai điệu dễ thuộc.', false),
  ('quang-le', 'Quang Lê', 'Dòng trữ tình - nhạc vàng trên các mục hải ngoại.', true),
  ('nhu-quynh', 'Như Quỳnh', 'Giọng nữ trữ tình, mục nhạc vàng của web nào cũng có.', false),
  ('dam-vinh-hung', 'Đàm Vĩnh Hưng', 'Ballad và nhạc sân khấu, thường có mục album riêng.', true),
  ('phuong-thanh', 'Phương Thanh', 'Nhạc trẻ nữ, chất giọng khàn đặc trưng thời web nhạc bảng.', false),
  ('ho-ngoc-ha', 'Hồ Ngọc Hà', 'Nhạc trẻ nữ, xuất hiện nhiều ở mục bài hát mới.', false),
  ('beethoven', 'Ludwig van Beethoven', 'Khí nhạc cổ điển, tác phẩm đã thuộc phạm vi công cộng.', false),
  ('chopin', 'Frédéric Chopin', 'Piano cổ điển, tác phẩm đã thuộc phạm vi công cộng.', false),
  ('celine', 'Celine Dion', 'Mục Âu Mỹ trên web nhạc Việt những năm 2000.', false),
  ('beatles', 'The Beatles', 'Mục Âu Mỹ, thường xếp cạnh các bản pop đương thời.', false),
  ('super-junior', 'Super Junior', 'Làn sóng Hàn trên các web nhạc Việt cuối thập niên.', false),
  ('wonder-girls', 'Wonder Girls', 'Nhạc Hàn, hay nằm ở cột nghe nhiều năm 2009.', false),
  ('teresa', 'Teresa Teng', 'Nhạc Hoa kinh điển, web Việt ghi tên Đặng Lệ Quân.', false),
  ('hoang-viet', 'Hoàng Việt', 'Tác giả dòng nhạc cách mạng trong mục nhạc đỏ.', false),
  ('luu-huu-phuoc', 'Lưu Hữu Phước', 'Tác giả dòng nhạc cách mạng trong mục nhạc đỏ.', false),
  ('nhom-demo', 'Nhóm Demo', 'Nghệ sĩ giả lập để mục Rap có hàng. Không phải ca sĩ thương mại.', false),
  ('nhieu-ca-si', 'Nhiều ca sĩ', 'Tuyển tập trên site, không phải album phòng thu.', false),
  ('dj-demo', 'DJ Demo', 'Bản mix minh họa cho mục Remix. Không phải track phát hành.', false)
on conflict (slug) do nothing;

insert into public.albums (slug, title, artist_id, year, hue)
select v.slug, v.title, a.id, v.year, v.hue
from (
  values
    ('tuyen-tap-my-tam', 'Tuyển tập Mỹ Tâm', 'my-tam', 2006, 332),
    ('nhac-tre-2007', 'Nhạc trẻ hay 2007', 'nhieu-ca-si', 2007, 205),
    ('tru-tinh-chon-loc', 'Trữ tình chọn lọc', 'nhieu-ca-si', 2005, 28),
    ('hoa-tau', 'Hòa tấu', 'nhieu-ca-si', 2004, 168),
    ('nhac-a', 'Nhạc Á chọn lọc', 'nhieu-ca-si', 2009, 286),
    ('nhac-do', 'Nhạc đỏ', 'nhieu-ca-si', 2003, 4),
    ('au-my', 'Âu Mỹ chọn lọc', 'nhieu-ca-si', 2008, 222),
    ('san-nhay', 'Sàn nhảy 2008', 'nhieu-ca-si', 2008, 312)
) as v(slug, title, artist_slug, year, hue)
join public.artists a on a.slug = v.artist_slug
on conflict (slug) do nothing;

insert into public.songs (slug, title, artist_id, album_id, genre_id, year, duration, plays, track_no)
select v.slug, v.title, a.id, al.id, g.id, v.year, v.duration, v.plays, v.track_no
from (
  values
    ('uoc-gi', 'Ước gì', 'my-tam', 'tuyen-tap-my-tam', 'nhac-tre', 2001, 266, 1844201, 0),
    ('cay-dan-sinh-vien', 'Cây đàn sinh viên', 'my-tam', 'tuyen-tap-my-tam', 'nhac-tre', 2002, 248, 1203310, 1),
    ('hoa-mi-toc-nau', 'Họa mi tóc nâu', 'my-tam', 'tuyen-tap-my-tam', 'nhac-tre', 2003, 271, 990214, 2),
    ('chi-con-lai-tinh-yeu', 'Chỉ còn lại tình yêu', 'lam-truong', 'nhac-tre-2007', 'nhac-tre', 2004, 259, 1510022, 0),
    ('kiep-ve-sau', 'Kiếp ve sầu', 'dan-truong', 'nhac-tre-2007', 'nhac-tre', 2005, 243, 1320888, 1),
    ('doi-nhu-mot-cuoc-choi', 'Đời như một cuộc chơi', 'wanbi', 'nhac-tre-2007', 'nhac-tre', 2008, 231, 876440, 2),
    ('binh-minh-se-mang-em-di', 'Bình minh sẽ mang em đi', 'dam-vinh-hung', 'nhac-tre-2007', 'nhac-tre', 2006, 286, 744120, 3),
    ('mua-tren-cuoc-tinh', 'Mưa trên cuộc tình', 'phuong-thanh', 'nhac-tre-2007', 'nhac-tre', 2005, 252, 688331, 4),
    ('giac-mo-tuyet-trang', 'Giấc mơ tuyết trắng', 'ho-ngoc-ha', 'nhac-tre-2007', 'nhac-tre', 2004, 240, 802114, 5),
    ('dap-vo-cay-dan', 'Đập vỡ cây đàn', 'quang-le', 'tru-tinh-chon-loc', 'nhac-vang', 2006, 312, 1102455, 0),
    ('vung-la-me-bay', 'Vùng lá me bay', 'quang-le', 'tru-tinh-chon-loc', 'tru-tinh', 2007, 298, 966120, 1),
    ('xin-tra-lai-thoi-gian', 'Xin trả lại thời gian', 'nhu-quynh', 'tru-tinh-chon-loc', 'tru-tinh', 2004, 327, 1400882, 2),
    ('fur-elise', 'Für Elise', 'beethoven', 'hoa-tau', 'khong-loi', 1810, 183, 540221, 0),
    ('da-khuc', 'Dạ khúc', 'chopin', 'hoa-tau', 'khong-loi', 1832, 256, 412008, 1),
    ('my-heart-will-go-on', 'My Heart Will Go On', 'celine', 'au-my', 'au-my', 1997, 279, 990043, 0),
    ('yesterday', 'Yesterday', 'beatles', 'au-my', 'au-my', 1965, 125, 870332, 1),
    ('sorry-sorry', 'Sorry Sorry', 'super-junior', 'nhac-a', 'han-quoc', 2009, 237, 1605440, 0),
    ('nobody', 'Nobody', 'wonder-girls', 'nhac-a', 'han-quoc', 2008, 211, 1012330, 1),
    ('ngot-ngao', 'Ngọt ngào', 'teresa', 'nhac-a', 'hoa-ngu', 1979, 214, 733210, 2),
    ('trang-thay-loi-muon-noi', 'Trăng thay lời muốn nói', 'teresa', 'nhac-a', 'hoa-ngu', 1977, 248, 812660, 3),
    ('tien-ve-sai-gon', 'Tiến về Sài Gòn', 'hoang-viet', 'nhac-do', 'cach-mang', 1966, 198, 455781, 0),
    ('giai-phong-mien-nam', 'Giải phóng miền Nam', 'luu-huu-phuoc', 'nhac-do', 'cach-mang', 1969, 176, 398220, 1),
    ('remix-pho', 'Remix phố đêm', 'dj-demo', 'san-nhay', 'remix', 2008, 204, 266140, 0),
    ('pho-dem', 'Phố đêm', 'nhom-demo', 'san-nhay', 'rap', 2008, 189, 188420, 1)
) as v(slug, title, artist_slug, album_slug, genre_slug, year, duration, plays, track_no)
join public.artists a on a.slug = v.artist_slug
join public.albums al on al.slug = v.album_slug
join public.genres g on g.slug = v.genre_slug
on conflict (slug) do nothing;

insert into public.playlists (slug, title, blurb, hue, position) values
  ('nghe-nhieu', 'Nghe nhiều tuần này', 'Các bài đang được bấm nhiều trên trang.', 210, 1),
  ('nhac-tre-vang', 'Nhạc trẻ vàng', 'Nhạc trẻ sân khấu những năm 2000.', 332, 2),
  ('dem-tru-tinh', 'Đêm trữ tình', 'Nhạc vàng và trữ tình nghe khuya.', 28, 3),
  ('thu-gian', 'Không lời thư giãn', 'Hòa tấu piano, không lời.', 168, 4),
  ('hit-chau-a', 'Hit châu Á', 'Nhạc Hàn và nhạc Hoa hay được tìm.', 286, 5),
  ('au-my-bat-hu', 'Âu Mỹ bất hủ', 'Pop Âu Mỹ trong mục nhạc ngoại.', 222, 6),
  ('nhac-do-chon', 'Nhạc đỏ chọn lọc', 'Nhạc cách mạng trong catalog demo.', 4, 7),
  ('san-nhay-cuoi-tuan', 'Sàn nhảy cuối tuần', 'Remix và rap minh họa, không phải track phát hành.', 312, 8)
on conflict (slug) do nothing;

insert into public.playlist_songs (playlist_id, song_id, position)
select p.id, s.id, v.pos
from (
  values
    ('nghe-nhieu', 'uoc-gi', 0),
    ('nghe-nhieu', 'sorry-sorry', 1),
    ('nghe-nhieu', 'chi-con-lai-tinh-yeu', 2),
    ('nghe-nhieu', 'xin-tra-lai-thoi-gian', 3),
    ('nghe-nhieu', 'kiep-ve-sau', 4),
    ('nhac-tre-vang', 'uoc-gi', 0),
    ('nhac-tre-vang', 'cay-dan-sinh-vien', 1),
    ('nhac-tre-vang', 'hoa-mi-toc-nau', 2),
    ('nhac-tre-vang', 'chi-con-lai-tinh-yeu', 3),
    ('nhac-tre-vang', 'kiep-ve-sau', 4),
    ('nhac-tre-vang', 'doi-nhu-mot-cuoc-choi', 5),
    ('nhac-tre-vang', 'binh-minh-se-mang-em-di', 6),
    ('nhac-tre-vang', 'mua-tren-cuoc-tinh', 7),
    ('nhac-tre-vang', 'giac-mo-tuyet-trang', 8),
    ('dem-tru-tinh', 'dap-vo-cay-dan', 0),
    ('dem-tru-tinh', 'vung-la-me-bay', 1),
    ('dem-tru-tinh', 'xin-tra-lai-thoi-gian', 2),
    ('thu-gian', 'fur-elise', 0),
    ('thu-gian', 'da-khuc', 1),
    ('hit-chau-a', 'sorry-sorry', 0),
    ('hit-chau-a', 'nobody', 1),
    ('hit-chau-a', 'ngot-ngao', 2),
    ('hit-chau-a', 'trang-thay-loi-muon-noi', 3),
    ('au-my-bat-hu', 'my-heart-will-go-on', 0),
    ('au-my-bat-hu', 'yesterday', 1),
    ('nhac-do-chon', 'tien-ve-sai-gon', 0),
    ('nhac-do-chon', 'giai-phong-mien-nam', 1),
    ('san-nhay-cuoi-tuan', 'remix-pho', 0),
    ('san-nhay-cuoi-tuan', 'pho-dem', 1)
) as v(playlist_slug, song_slug, pos)
join public.playlists p on p.slug = v.playlist_slug
join public.songs s on s.slug = v.song_slug
on conflict do nothing;
