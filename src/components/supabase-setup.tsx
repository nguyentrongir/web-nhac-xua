export function SupabaseSetup({ error }: { error?: string | null }) {
  return (
    <div className="empty">
      {error ? (
        <p>Supabase trả lỗi: {error}</p>
      ) : (
        <p>Chưa nối Supabase. Thêm vào file `.env.local`:</p>
      )}
      <pre className="env-sample">{`SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJ...`}</pre>
      <p>
        Rồi chạy SQL trong `supabase/schema.sql` (SQL Editor của project). Bài
        viết thêm ở bảng `posts`. Thể loại, ca sĩ, album, playlist, bài hát thêm
        ở bảng cùng tên. Bài hát chọn thể loại, ca sĩ, album bằng cột khóa ngoại.
        Một bài nằm nhiều playlist thì thêm dòng ở `playlist_songs`.
      </p>
    </div>
  );
}
