# Danh mục nhạc trong Supabase

Trang không còn mảng nhạc trong code. `getMusic()` đọc các bảng:

- `genres` — thể loại
- `artists` — ca sĩ (`featured = true` thì hiện ở cột trái)
- `albums` — album, `artist_id` trỏ ca sĩ
- `songs` — bài hát. Chọn thể loại, ca sĩ, album bằng `genre_id`, `artist_id`, `album_id`. `track_no` là thứ tự trong album.
- `playlists` — playlist
- `playlist_songs` — bài thuộc playlist nào, `position` là thứ tự. Một bài thêm nhiều dòng thì nằm nhiều playlist.

Khách chỉ được `select` (RLS). Thêm và sửa trong Table Editor của Supabase, role đó bỏ qua RLS.

## Dữ liệu thật

`node scripts/fetch-itunes.mjs` gọi iTunes Search API, ghi `supabase/real-catalog.sql`.

File đó xóa catalog demo rồi chèn bài thật: tên, ca sĩ, album, năm, thời lượng, và link preview 30 giây vào cột `songs.file`. Chạy file trong SQL Editor. Anon key chỉ được đọc, không insert được từ app.

File `.env.local` cần `SUPABASE_URL` và `SUPABASE_ANON_KEY`.
