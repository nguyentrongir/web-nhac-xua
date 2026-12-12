# Nhạc Xưa

Web nghe nhạc, giao diện portal Việt Nam những năm 2000: header, menu trái, nội dung giữa, cột nghe nhiều bên phải. Catalog và bài viết đọc từ Supabase. Khách chỉ được `select` (RLS). Thêm / sửa dữ liệu trong Table Editor hoặc SQL Editor.

Stack: Next.js 16 (App Router) · React 19 · TypeScript · `@supabase/supabase-js`.

## Chạy local

```bash
npm install
copy .env.example .env.local
npm run dev
```

Mở http://localhost:3000.

`.env.local`:

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=

# noel | tet | để trống = giao diện mặc định
# noel cũng nhận christmas, xmas. tet cũng nhận lunar.
SITE_THEME=
```

Thiếu `SUPABASE_URL` hoặc `SUPABASE_ANON_KEY` thì trang hiện hướng dẫn nối Supabase, không crash.

Build production:

```bash
npm run build
npm start
```

## Database

1. Tạo project trên [Supabase](https://supabase.com).
2. SQL Editor: chạy toàn bộ `supabase/schema.sql`.

File đó tạo bảng, bật RLS (anon/authenticated chỉ `select`), và seed catalog demo (thể loại, ca sĩ, album, bài, playlist). Bài demo không có file nghe — player chạy giả lập thời gian.

### Catalog iTunes (preview 30 giây)

`schema.sql` là dữ liệu minh họa. Muốn bài thật (tên, ca sĩ, album, năm, thời lượng, link preview):

```bash
node scripts/fetch-itunes.mjs
```

Script gọi iTunes Search API, ghi `supabase/real-catalog.sql`. Chạy file đó trong SQL Editor. Nó xóa `playlist_songs`, `songs`, `playlists`, `albums`, `artists` rồi chèn lại. Không đụng bảng `posts` và `genres`.

Anon key không insert được từ app. Mọi ghi dữ liệu làm trên dashboard Supabase.

### Bảng

| Bảng | Việc |
| --- | --- |
| `genres` | Thể loại. `position` là thứ tự menu. |
| `artists` | Ca sĩ. `featured = true` hiện cột trái. |
| `albums` | Album. `artist_id` trỏ ca sĩ. `hue` là màu bìa (0–359). |
| `songs` | Bài hát. `genre_id`, `artist_id`, `album_id`. `track_no` thứ tự trong album. `duration` tính bằng giây. `plays` dùng cho BXH. `file` là URL audio; để trống = player demo. |
| `playlists` | Playlist. `position` thứ tự. |
| `playlist_songs` | Bài thuộc playlist. `position` thứ tự. Một bài nhiều dòng = nhiều playlist. |
| `posts` | Bài viết / MV. `youtube_url` bắt buộc. Chỉ hiện khi `published_at` không null và ≤ hiện tại. |

Chi tiết quan hệ: `docs/danh-muc.md`.

Thêm bài viết (SQL Editor hoặc Table Editor):

```sql
insert into public.posts (slug, title, excerpt, body, youtube_url)
values (
  'ten-bai',
  'Tên bài',
  'Mô tả ngắn',
  'Nội dung.',
  'https://www.youtube.com/watch?v=VIDEO_ID'
);
```

`songs.file` nhận URL phát được bằng thẻ `<audio>` (preview iTunes, file trong `public`, link trực tiếp). Ví dụ nội bộ: `/audio/ten-bai.mp3`.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/` | Bài viết mới + album nổi bật |
| `/bxh` | Bài xếp theo `plays` |
| `/nhac-moi` | Bài mới |
| `/the-loai`, `/the-loai/[slug]` | Thể loại |
| `/album`, `/album/[slug]` | Album và tracklist |
| `/ca-si`, `/ca-si/[slug]` | Ca sĩ |
| `/playlist`, `/playlist/[slug]` | Playlist |
| `/bai-hat/[slug]` | Trang bài hát |
| `/tim-kiem?q=&genre=` | Tìm theo tên bài / ca sĩ, lọc thể loại |
| `/bai-viet`, `/bai-viet/[slug]` | Bài viết, nhúng YouTube |
| `/video` | Redirect sang `/bai-viet` |
| `/karaoke` | Chưa gắn phòng thu |
| `/dang-nhap`, `/dang-nhap?tab=dang-ky` | Form demo, chưa có tài khoản |

Player nằm trên mọi trang. Bấm bài trong bảng để nghe. Có `file` thì phát audio; không có thì thanh thời gian chạy demo và ghi “chưa gắn file MP3”. Đăng nhập / karaoke cố ý chưa nối backend.

## Giao diện mùa

`SITE_THEME=noel` hoặc `SITE_THEME=tet` trong `.env.local`, rồi restart `next dev`. Class gắn lên `<body>` (`theme-noel` / `theme-tet`) kèm lớp hiệu ứng trong `src/components/season.tsx`. Để trống để về giao diện mặc định.

## Cấu trúc

```
src/app/            route
src/components/     khung 3 cột, player, bảng bài, form
src/lib/catalog.ts  đọc nhạc từ Supabase
src/lib/posts.ts    đọc posts
src/lib/music.ts    kiểu dữ liệu + lọc / xếp hạng
src/lib/theme.ts    SITE_THEME
supabase/schema.sql schema + seed demo
scripts/fetch-itunes.mjs  sinh real-catalog.sql
```

Layout force-dynamic: mỗi request đọc Supabase, không cache trang tĩnh.
