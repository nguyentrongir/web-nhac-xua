-- Thay catalog demo bằng bài lấy từ iTunes Search (preview 30 giây).
-- Chạy trong SQL Editor. Không đè bảng posts / genres.

delete from public.playlist_songs;
delete from public.songs;
delete from public.playlists;
delete from public.albums;
delete from public.artists;

insert into public.artists (slug, name, bio, featured) values
  ('my-tam', 'Mỹ Tâm', '', true),
  ('son-tung-m-tp', 'Sơn Tùng M-TP', '', true),
  ('son-tung-m-tp-tyga', 'Sơn Tùng M-TP & Tyga', '', false),
  ('ha-anh-tuan', 'Hà Anh Tuấn', '', true),
  ('ho-ngoc-ha', 'Hồ Ngọc Hà', '', false),
  ('bich-phuong', 'Bích Phương', '', false),
  ('den', 'Đen', '', true),
  ('ngot-den', 'Ngọt & Đen', '', false),
  ('den-min', 'Đen & MIN', '', false),
  ('hieuthuhai', 'HIEUTHUHAI', '', false),
  ('hieuthuhai-marzuz', 'HIEUTHUHAI & marzuz', '', false),
  ('le-quyen', 'Lệ Quyên', '', true),
  ('quang-le', 'Quang Lê', '', false),
  ('nhu-quynh', 'Như Quỳnh', '', false),
  ('khanh-ly', 'Khánh Ly', '', false),
  ('blackpink', 'BLACKPINK', '', false),
  ('iu', 'IU', '', false),
  ('taylor-swift', 'Taylor Swift', '', false),
  ('the-beatles', 'The Beatles', '', false),
  ('teresa-teng', 'Teresa Teng', '', false),
  ('jean-bernard-pommier', 'Jean-Bernard Pommier', '', false),
  ('pio-palumbo', 'Pio Palumbo', '', false),
  ('top-ca-quan-khu-7', 'Top Ca Quan Khu 7', '', false)
on conflict (slug) do update set name = excluded.name, featured = excluded.featured;

insert into public.albums (slug, title, artist_id, year, hue)
select v.slug, v.title, a.id, v.year, v.hue
from (
  values
    ('tam-9-1492508169', 'Tâm 9', 'my-tam', 2017, 138),
    ('hen-uoc-tu-hu-vo-live-single-1612430634', 'Hẹn Ước Từ Hư Vô (Live) - Single', 'my-tam', 2022, 16),
    ('dung-cung-thanh-sai-single-1533797265', 'Đúng Cũng Thành Sai - Single', 'my-tam', 2020, 62),
    ('supercar-single-6833517709', 'SUPERCAR - Single', 'son-tung-m-tp', 2026, 138),
    ('come-my-way-single-6770896821', 'Come My Way - Single', 'son-tung-m-tp-tyga', 2026, 223),
    ('dung-lam-trai-tim-anh-dau-single-1749963507', 'Đừng Làm Trái Tim Anh Đau - Single', 'son-tung-m-tp', 2024, 235),
    ('fragile-1600822017', 'Fragile', 'ha-anh-tuan', 2017, 322),
    ('truyen-ngan-1594202968', 'Truyện Ngắn', 'ha-anh-tuan', 2020, 155),
    ('thang-may-em-nho-anh-single-1594200624', 'Tháng Mấy Em Nhớ Anh? - Single', 'ha-anh-tuan', 2021, 280),
    ('ho-ngoc-ha-vol-8-6834851357', 'Hồ Ngọc Hà, Vol. 8', 'ho-ngoc-ha', 2026, 211),
    ('loi-ong-buom-feat-ha-an-huy-single-6833362472', 'Lời Ong Bướm (feat. Hà An Huy) - Single', 'ho-ngoc-ha', 2026, 47),
    ('tam-trang-tan-hoi-cham-mot-chut-ep-1822235336', 'tâm trạng tan hơi chậm một chút - EP', 'bich-phuong', 2020, 198),
    ('rang-em-mai-o-ben-single-1749516325', 'Rằng Em Mãi Ở Bên - Single', 'bich-phuong', 2015, 272),
    ('co-khi-nao-roi-xa-1749493296', 'Có Khi Nào Rời Xa', 'bich-phuong', 2012, 54),
    ('loi-nho-feat-phuong-anh-dao-single-1556531534', 'Lối Nhỏ (feat. Phương Anh Đào) - Single', 'den', 2019, 88),
    ('cho-toi-lang-thang-single-1607511236', 'Cho Tôi Lang Thang - Single', 'ngot-den', 2017, 189),
    ('bai-nay-chill-phet-single-1637380087', 'Bài Này Chill Phết - Single', 'den-min', 2019, 31),
    ('mat-nham-mat-mo-1893717429', 'Mắt Nhắm Mắt Mở', 'hieuthuhai', 2026, 123),
    ('ai-cung-phai-bat-dau-tu-dau-do-1728885950', 'Ai Cũng Phải Bắt Đầu Từ Đâu Đó', 'hieuthuhai-marzuz', 2023, 357),
    ('gia-nhu-anh-la-em-single-6794397079', 'Giá Như Anh Là Em - Single', 'le-quyen', 2026, 63),
    ('giac-mo-co-that-6793688365', 'Giấc Mơ Có Thật', 'le-quyen', 2004, 332),
    ('con-tim-dai-kho-6793687763', 'Con Tim Dại Khờ', 'le-quyen', 2013, 204),
    ('dap-vo-cay-dan-1761239101', 'Đập Vỡ Cây Đàn', 'quang-le', 2007, 85),
    ('ben-xuan-1761240201', 'Bến Xuân', 'quang-le', 2007, 355),
    ('xin-goi-nhau-la-co-nhan-1761418479', 'Xin Gọi Nhau Là Cố Nhân', 'quang-le', 2004, 108),
    ('chuyen-hoa-sim-1455184419', 'Chuyện Hoa Sim', 'nhu-quynh', 1994, 270),
    ('la-giuong-1755024206', 'Lạ Giường', 'nhu-quynh', 2012, 0),
    ('ao-hoa-best-of-nhu-quynh-2-1757888229', 'Áo Hoa: Best of Như Quỳnh 2', 'nhu-quynh', 2004, 249),
    ('ha-trang-1557955735', 'Hạ Trắng', 'khanh-ly', 1990, 179),
    ('tinh-nho-1601354412', 'Tình Nhớ', 'khanh-ly', 1990, 101),
    ('con-tuoi-nao-cho-em-1557965822', 'Còn Tuổi Nào Cho Em', 'khanh-ly', 2003, 134),
    ('how-you-like-that-single-1519364406', 'How You Like That - Single', 'blackpink', 2020, 315),
    ('as-if-it-s-your-last-single-1251249729', 'AS IF IT''S YOUR LAST - Single', 'blackpink', 2017, 69),
    ('jump-single-1824672650', 'JUMP - Single', 'blackpink', 2025, 321),
    ('real-409076726', 'Real', 'iu', 2010, 66),
    ('love-wins-all-single-1726888401', 'Love wins all - Single', 'iu', 2024, 211),
    ('palette-1229073300', 'Palette', 'iu', 2017, 111),
    ('lover-1468058165', 'Lover', 'taylor-swift', 2019, 89),
    ('the-life-of-a-showgirl-1838810949', 'The Life of a Showgirl', 'taylor-swift', 2025, 90),
    ('help-1441164524', 'Help!', 'the-beatles', 1965, 334),
    ('let-it-be-1441164495', 'Let It Be', 'the-beatles', 1970, 143),
    ('a-hard-day-s-night-1441164416', 'A Hard Day''s Night', 'the-beatles', 1964, 60),
    ('vol-1-1714141074', '金鼎獎系列Ⅱ :鄧麗君精選, Vol. 1', 'teresa-teng', 1990, 346),
    ('album-1443271432', '復黑王: 我只在乎你', 'teresa-teng', 1987, 221),
    ('album-1443337039', '摘金寶典', 'teresa-teng', 1980, 3),
    ('50-best-piano-693294486', '50 Best Piano', 'jean-bernard-pommier', 2005, 84),
    ('nocturne-op-9-no-2-single-1702316475', 'Nocturne Op. 9 No. 2 - Single', 'pio-palumbo', 2023, 41),
    ('chao-anh-giai-phong-quan-1563138733', 'Chào Anh Giải Phóng Quân', 'top-ca-quan-khu-7', 2015, 222)
) as v(slug, title, artist_slug, year, hue)
join public.artists a on a.slug = v.artist_slug
on conflict (slug) do update set title = excluded.title, year = excluded.year, hue = excluded.hue;

insert into public.songs (slug, title, artist_id, album_id, genre_id, year, duration, plays, track_no, file)
select v.slug, v.title, a.id, al.id, g.id, v.year, v.duration, 0, v.track_no, v.file
from (
  values
    ('nguoi-hay-quen-em-di-1492508303', 'Người Hãy Quên Em Đi', 'my-tam', 'tam-9-1492508169', 'nhac-tre', 2017, 232, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/47/54/d3475442-31cd-7cbb-0a2e-889ddb09e5c4/mzaf_17594573967235662516.plus.aac.p.m4a'),
    ('hen-uoc-tu-hu-vo-live-1612430644', 'Hẹn Ước Từ Hư Vô (Live)', 'my-tam', 'hen-uoc-tu-hu-vo-live-single-1612430634', 'nhac-tre', 2022, 248, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cb/9a/6c/cb9a6c19-0fce-fc81-aa28-98bed3ab3212/mzaf_8715552121556303588.plus.aac.p.m4a'),
    ('dung-cung-thanh-sai-1533797272', 'Đúng Cũng Thành Sai', 'my-tam', 'dung-cung-thanh-sai-single-1533797265', 'nhac-tre', 2020, 287, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/b0/e8/d7b0e856-71f0-1364-0dbe-a630ac55e12f/mzaf_14034744102413380567.plus.aac.p.m4a'),
    ('supercar-6833517717', 'SUPERCAR', 'son-tung-m-tp', 'supercar-single-6833517709', 'nhac-tre', 2026, 155, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/75/50/3a/75503a58-1fdd-e53b-c832-77d6cfbe2036/mzaf_6415438140155451564.plus.aac.p.m4a'),
    ('come-my-way-6770896822', 'Come My Way', 'son-tung-m-tp-tyga', 'come-my-way-single-6770896821', 'nhac-tre', 2026, 193, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f9/c9/76/f9c97670-bc06-2904-0e30-11ac6639a817/mzaf_17462857484679588249.plus.aac.p.m4a'),
    ('dung-lam-trai-tim-anh-dau-1749963740', 'Đừng Làm Trái Tim Anh Đau', 'son-tung-m-tp', 'dung-lam-trai-tim-anh-dau-single-1749963507', 'nhac-tre', 2024, 279, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b0/13/7c/b0137c01-aa71-4764-11a0-8930dbd3afe1/mzaf_9928953135043326013.plus.aac.p.m4a'),
    ('thang-tu-la-loi-noi-doi-cua-em-1600822435', 'Tháng Tư Là Lời Nói Dối Của Em', 'ha-anh-tuan', 'fragile-1600822017', 'nhac-tre', 2017, 310, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/37/88/1d/37881d54-f187-fb1b-b785-3c10e12a9d1b/mzaf_9273899047175205530.plus.aac.p.m4a'),
    ('xuan-thi-1594202972', 'Xuân Thì', 'ha-anh-tuan', 'truyen-ngan-1594202968', 'nhac-tre', 2020, 346, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/39/c7/79/39c779f8-3fbd-a477-b87c-bc811e15ea48/mzaf_18015555352524751649.plus.aac.p.m4a'),
    ('thang-may-em-nho-anh-1594200627', 'Tháng Mấy Em Nhớ Anh?', 'ha-anh-tuan', 'thang-may-em-nho-anh-single-1594200624', 'nhac-tre', 2021, 300, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/c1/ac/e8/c1ace809-18a6-e7a6-7f99-ed904a029a24/mzaf_10613784135701754769.plus.aac.p.m4a'),
    ('than-mat-feat-suboi-6834851776', 'Thân Mật (feat. Suboi)', 'ho-ngoc-ha', 'ho-ngoc-ha-vol-8-6834851357', 'nhac-tre', 2026, 210, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/be/25/02be2506-7b5c-e0fe-576a-53471b3dcf62/mzaf_15812149127190280300.plus.aac.p.m4a'),
    ('moi-anh-thoi-feat-ha-anh-tuan-6834851773', 'Mỗi Anh Thôi (feat. Hà Anh Tuấn)', 'ho-ngoc-ha', 'ho-ngoc-ha-vol-8-6834851357', 'nhac-tre', 2026, 238, 1, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/c7/0e/54c70ef0-1aae-3d2c-c6d7-a259a527a836/mzaf_5324888142631393195.plus.aac.p.m4a'),
    ('loi-ong-buom-feat-ha-an-huy-6833362479', 'Lời Ong Bướm (feat. Hà An Huy)', 'ho-ngoc-ha', 'loi-ong-buom-feat-ha-an-huy-single-6833362472', 'nhac-tre', 2026, 288, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/0f/3c/b30f3c38-4243-d218-2a0c-fa1166d3ad22/mzaf_17784576613189039288.plus.aac.p.m4a'),
    ('em-bo-hut-thuoc-chua-feat-traitimtrongvang-1822235644', 'em bỏ hút thuốc chưa (feat. traitimtrongvang)', 'bich-phuong', 'tam-trang-tan-hoi-cham-mot-chut-ep-1822235336', 'nhac-tre', 2020, 216, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0c/dd/b6/0cddb6cd-9544-b1a9-8ed5-9336a0f3491f/mzaf_18133484903250318349.plus.aac.p.m4a'),
    ('rang-em-mai-o-ben-1749516340', 'Rằng Em Mãi Ở Bên', 'bich-phuong', 'rang-em-mai-o-ben-single-1749516325', 'nhac-tre', 2015, 223, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/45/f0/1f/45f01f04-b250-81c9-02a0-0394c060c703/mzaf_1036588067952618044.plus.aac.p.m4a'),
    ('co-khi-nao-roi-xa-1749493301', 'Có Khi Nào Rời Xa', 'bich-phuong', 'co-khi-nao-roi-xa-1749493296', 'nhac-tre', 2012, 265, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d8/5b/3b/d85b3b6c-dcc8-5264-d6ae-bebe98926183/mzaf_13016324975927695976.plus.aac.p.m4a'),
    ('loi-nho-feat-phuong-anh-dao-1556531535', 'Lối Nhỏ (feat. Phương Anh Đào)', 'den', 'loi-nho-feat-phuong-anh-dao-single-1556531534', 'rap', 2019, 253, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2a/94/c6/2a94c63c-1977-3ac3-2f1f-31576871bf14/mzaf_4420170233551035322.plus.aac.p.m4a'),
    ('cho-toi-lang-thang-1607511243', 'Cho Tôi Lang Thang', 'ngot-den', 'cho-toi-lang-thang-single-1607511236', 'rap', 2017, 259, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/3d/0c/c3/3d0cc3a0-8bb8-3ba3-c20f-aacee4333620/mzaf_715016338602933690.plus.aac.p.m4a'),
    ('bai-nay-chill-phet-1637380094', 'Bài Này Chill Phết', 'den-min', 'bai-nay-chill-phet-single-1637380087', 'rap', 2019, 276, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/09/09/cb/0909cb07-b7dc-315a-296e-8528e7e3c3e7/mzaf_8402416386540560581.plus.aac.p.m4a'),
    ('nguoi-im-lang-gap-nguoi-hay-noi-1893717436', 'Người Im Lặng Gặp Người Hay Nói', 'hieuthuhai', 'mat-nham-mat-mo-1893717429', 'rap', 2026, 256, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/3b/b6/473bb6b3-4481-219f-789b-ddd6562723e9/mzaf_11536060989767366871.plus.aac.p.m4a'),
    ('exit-sign-1728886502', 'Exit Sign', 'hieuthuhai-marzuz', 'ai-cung-phai-bat-dau-tu-dau-do-1728885950', 'rap', 2023, 202, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/0f/79/220f7908-767b-814a-a751-174f87a35faf/mzaf_6533301712512443960.plus.aac.p.m4a'),
    ('khong-the-say-1728886495', 'Không Thể Say', 'hieuthuhai', 'ai-cung-phai-bat-dau-tu-dau-do-1728885950', 'rap', 2023, 228, 1, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/65/61/6e/65616ef9-10ba-645c-0c7c-f2752cf993da/mzaf_17801968361475888022.plus.aac.p.m4a'),
    ('gia-nhu-anh-la-em-6794397082', 'Giá Như Anh Là Em', 'le-quyen', 'gia-nhu-anh-la-em-single-6794397079', 'nhac-vang', 2026, 254, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7a/e5/40/7ae540bd-915d-eda9-fd68-683715cd0002/mzaf_6438816214895925436.plus.aac.p.m4a'),
    ('giac-mo-co-that-6793688368', 'Giấc Mơ Có Thật', 'le-quyen', 'giac-mo-co-that-6793688365', 'nhac-vang', 2004, 260, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/07/78/b9/0778b9f3-48b8-83f8-78d5-5499d8053cc4/mzaf_10530004254735191519.plus.aac.p.m4a'),
    ('neu-em-duoc-chon-lua-6793687768', 'Nếu Em Được Chọn Lựa', 'le-quyen', 'con-tim-dai-kho-6793687763', 'nhac-vang', 2013, 318, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/96/fd/85/96fd8565-c213-909f-71b4-fb27409c5c8b/mzaf_648257280958761099.plus.aac.p.m4a'),
    ('dap-vo-cay-dan-1761239102', 'Đập Vỡ Cây Đàn', 'quang-le', 'dap-vo-cay-dan-1761239101', 'nhac-vang', 2007, 304, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/76/e1/ac/76e1ace9-78d9-2e00-9a95-323fd39b09d7/mzaf_17279084755536989322.plus.aac.p.m4a'),
    ('xuan-nay-con-khong-ve-1761240203', 'Xuân Này Con Không Về', 'quang-le', 'ben-xuan-1761240201', 'nhac-vang', 2007, 286, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5f/86/01/5f86012a-8037-afea-fce4-92af942ba1d6/mzaf_16201834732450312013.plus.aac.p.m4a'),
    ('co-hang-xom-1761418485', 'Cô Hàng Xóm', 'quang-le', 'xin-goi-nhau-la-co-nhan-1761418479', 'nhac-vang', 2004, 286, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/09/03/49/090349dc-f705-e191-8d5e-93213821f7e8/mzaf_17715977584673309246.plus.aac.p.m4a'),
    ('chuyen-hoa-sim-1455184424', 'Chuyện Hoa Sim', 'nhu-quynh', 'chuyen-hoa-sim-1455184419', 'tru-tinh', 1994, 339, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/71/89/24/718924d1-8543-69bd-3583-e413d9d88e90/mzaf_10218240521517388051.plus.aac.p.m4a'),
    ('vung-la-me-bay-1755024209', 'Vùng Lá Me Bay', 'nhu-quynh', 'la-giuong-1755024206', 'tru-tinh', 2012, 320, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2c/86/e1/2c86e184-9863-371d-e888-24cd7792415e/mzaf_15888187857259704799.plus.aac.p.m4a'),
    ('hoa-trinh-nu-1757888399', 'Hoa Trinh Nữ', 'nhu-quynh', 'ao-hoa-best-of-nhu-quynh-2-1757888229', 'tru-tinh', 2004, 319, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c8/63/2d/c8632ddb-f1ea-5154-4518-1b71216c624d/mzaf_225575902984847265.plus.aac.p.m4a'),
    ('tuoi-da-buon-1557956200', 'Tuổi Đá Buồn', 'khanh-ly', 'ha-trang-1557955735', 'tru-tinh', 1990, 305, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/00/2c/ff/002cffb3-377e-531a-4ac0-778500d9e69e/mzaf_11226409069251230642.plus.aac.p.m4a'),
    ('diem-xua-1601354433', 'Diễm Xưa', 'khanh-ly', 'tinh-nho-1601354412', 'tru-tinh', 1990, 306, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/bc/ac/44bcaceb-2729-7b2d-7ee5-5eacc8f0b0ae/mzaf_14367472107743855368.plus.aac.p.m4a'),
    ('con-tuoi-nao-cho-em-1557966366', 'Còn Tuổi Nào Cho Em', 'khanh-ly', 'con-tuoi-nao-cho-em-1557965822', 'tru-tinh', 2003, 249, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/cb/76/3d/cb763dfb-b37b-bee1-1c63-e8b986417e19/mzaf_2274958275929352719.plus.aac.p.m4a'),
    ('how-you-like-that-1519364407', 'How You Like That', 'blackpink', 'how-you-like-that-single-1519364406', 'han-quoc', 2020, 181, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a7/b1/5d/a7b15d5c-e4a6-52e4-8700-15b13b1b9c5d/mzaf_2562596897017350825.plus.aac.p.m4a'),
    ('as-if-it-s-your-last-1251249891', 'As If It''s Your Last', 'blackpink', 'as-if-it-s-your-last-single-1251249729', 'han-quoc', 2017, 215, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/32/06/72/3206723c-410f-9612-04b3-cde384fd0738/mzaf_17471377313065427233.plus.aac.p.m4a'),
    ('jump-1824672652', 'JUMP', 'blackpink', 'jump-single-1824672650', 'han-quoc', 2025, 165, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c0/e5/22/c0e5223b-b169-bd10-5673-78a4a50ee9b1/mzaf_14292064936326881473.plus.aac.p.m4a'),
    ('good-day-409076748', 'Good Day', 'iu', 'real-409076726', 'han-quoc', 2010, 234, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/12/de/86/12de86be-3968-e309-f4da-3e624ec4ff49/mzaf_11516704482831655132.plus.aac.p.m4a'),
    ('love-wins-all-1726888402', 'Love wins all', 'iu', 'love-wins-all-single-1726888401', 'han-quoc', 2024, 271, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/94/79/f5/9479f56a-ac54-6449-3603-0645090bb3c1/mzaf_7391528050042328078.plus.aac.p.m4a'),
    ('palette-feat-g-dragon-1229073310', 'Palette (feat. G-DRAGON)', 'iu', 'palette-1229073300', 'han-quoc', 2017, 217, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1f/02/ec/1f02ec43-61e0-b241-3832-16ce29c3d280/mzaf_8074590719931790363.plus.aac.p.m4a'),
    ('cruel-summer-1468058171', 'Cruel Summer', 'taylor-swift', 'lover-1468058165', 'au-my', 2019, 178, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/af/81/44af8168-9609-1b85-5048-ada08dceacf3/mzaf_1341699644335558812.plus.aac.p.m4a'),
    ('the-fate-of-ophelia-1838810951', 'The Fate of Ophelia', 'taylor-swift', 'the-life-of-a-showgirl-1838810949', 'au-my', 2025, 226, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/58/ca/29/58ca29ec-4854-b775-438c-a0020ac521ac/mzaf_9238080333727224352.plus.aac.p.m4a'),
    ('lover-1468058173', 'Lover', 'taylor-swift', 'lover-1468058165', 'au-my', 2019, 221, 1, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e0/db/47/e0db47b0-7f70-0631-0414-cd4777d2fb3e/mzaf_6362891154838442638.plus.aac.p.m4a'),
    ('yesterday-1441164805', 'Yesterday', 'the-beatles', 'help-1441164524', 'au-my', 1965, 126, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d1/69/2d/d1692d74-fe32-c676-7a1d-00deacae1644/mzaf_11316115358642175957.plus.aac.p.m4a'),
    ('let-it-be-1441164738', 'Let It Be', 'the-beatles', 'let-it-be-1441164495', 'au-my', 1970, 243, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/60/76/fd/6076fd8f-422a-d5e3-7b02-5953bc93cfbd/mzaf_3945462995290301839.plus.aac.p.m4a'),
    ('and-i-love-her-1441164421', 'And I Love Her', 'the-beatles', 'a-hard-day-s-night-1441164416', 'au-my', 1964, 150, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/43/e0/95/43e095c6-ef7c-d45a-7fbe-ab89b37e0336/mzaf_18008742720880760686.plus.aac.p.m4a'),
    ('bai-1714141092', '月亮代表我的心', 'teresa-teng', 'vol-1-1714141074', 'hoa-ngu', 1990, 206, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b7/e3/bb/b7e3bb1b-c634-0456-0812-d50e3bf2ab36/mzaf_9017734152513735241.plus.aac.p.m4a'),
    ('bai-1443272208', '我只在乎你', 'teresa-teng', 'album-1443271432', 'hoa-ngu', 1987, 252, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/ce/4c/3fce4cca-d941-8c76-ed93-81cc69c1a570/mzaf_2382513580191247736.plus.aac.p.m4a'),
    ('bai-1443337052', '忘記他 (粵語)', 'teresa-teng', 'album-1443337039', 'hoa-ngu', 1980, 178, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/56/a8/e956a835-9dc7-97c9-3b6a-6235265de305/mzaf_12402533872936771277.plus.aac.p.m4a'),
    ('fur-elise-693294522', 'Fur Elise', 'jean-bernard-pommier', '50-best-piano-693294486', 'khong-loi', 2005, 146, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/82/1b/07/821b075f-3dad-6747-b78d-0052069ccfec/mzaf_4982626895886131124.plus.aac.p.m4a'),
    ('nocturne-op-9-no-2-1702316900', 'Nocturne Op. 9 No. 2', 'pio-palumbo', 'nocturne-op-9-no-2-single-1702316475', 'khong-loi', 2023, 237, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fb/1d/cf/fb1dcfc4-5172-e2b6-ca88-89d12e0f277a/mzaf_16060230781102390857.plus.aac.p.m4a'),
    ('tien-ve-sai-gon-1563138876', 'Tiến Về Sài Gòn', 'top-ca-quan-khu-7', 'chao-anh-giai-phong-quan-1563138733', 'cach-mang', 2015, 291, 0, 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/ce/97/de/ce97de7a-f986-5d5c-67a6-f2d1df654231/mzaf_8137822868682397158.plus.aac.p.m4a')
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
  ('nhac-tre-hom-nay', 'Nhạc trẻ', 'Bài nhạc trẻ đang có trên Apple Music.', 332, 1),
  ('tru-tinh-vang', 'Trữ tình - nhạc vàng', 'Trữ tình và nhạc vàng.', 28, 2),
  ('rap-viet', 'Rap', 'Rap Việt.', 312, 3),
  ('quoc-te', 'Âu Mỹ - Hàn - Hoa', 'Nhạc ngoại.', 222, 4),
  ('khong-loi', 'Không lời', 'Khí nhạc.', 168, 5)
on conflict (slug) do update set title = excluded.title, blurb = excluded.blurb, hue = excluded.hue, position = excluded.position;

insert into public.playlist_songs (playlist_id, song_id, position)
select p.id, s.id, v.pos
from (
  values
    ('nhac-tre-hom-nay', 'nguoi-hay-quen-em-di-1492508303', 0),
    ('nhac-tre-hom-nay', 'hen-uoc-tu-hu-vo-live-1612430644', 1),
    ('nhac-tre-hom-nay', 'dung-cung-thanh-sai-1533797272', 2),
    ('nhac-tre-hom-nay', 'supercar-6833517717', 3),
    ('nhac-tre-hom-nay', 'come-my-way-6770896822', 4),
    ('nhac-tre-hom-nay', 'dung-lam-trai-tim-anh-dau-1749963740', 5),
    ('nhac-tre-hom-nay', 'thang-tu-la-loi-noi-doi-cua-em-1600822435', 6),
    ('nhac-tre-hom-nay', 'xuan-thi-1594202972', 7),
    ('nhac-tre-hom-nay', 'thang-may-em-nho-anh-1594200627', 8),
    ('nhac-tre-hom-nay', 'than-mat-feat-suboi-6834851776', 9),
    ('nhac-tre-hom-nay', 'moi-anh-thoi-feat-ha-anh-tuan-6834851773', 10),
    ('nhac-tre-hom-nay', 'loi-ong-buom-feat-ha-an-huy-6833362479', 11),
    ('nhac-tre-hom-nay', 'em-bo-hut-thuoc-chua-feat-traitimtrongvang-1822235644', 12),
    ('nhac-tre-hom-nay', 'rang-em-mai-o-ben-1749516340', 13),
    ('nhac-tre-hom-nay', 'co-khi-nao-roi-xa-1749493301', 14),
    ('tru-tinh-vang', 'chuyen-hoa-sim-1455184424', 0),
    ('tru-tinh-vang', 'vung-la-me-bay-1755024209', 1),
    ('tru-tinh-vang', 'hoa-trinh-nu-1757888399', 2),
    ('tru-tinh-vang', 'tuoi-da-buon-1557956200', 3),
    ('tru-tinh-vang', 'diem-xua-1601354433', 4),
    ('tru-tinh-vang', 'con-tuoi-nao-cho-em-1557966366', 5),
    ('tru-tinh-vang', 'gia-nhu-anh-la-em-6794397082', 6),
    ('tru-tinh-vang', 'giac-mo-co-that-6793688368', 7),
    ('tru-tinh-vang', 'neu-em-duoc-chon-lua-6793687768', 8),
    ('tru-tinh-vang', 'dap-vo-cay-dan-1761239102', 9),
    ('tru-tinh-vang', 'xuan-nay-con-khong-ve-1761240203', 10),
    ('tru-tinh-vang', 'co-hang-xom-1761418485', 11),
    ('rap-viet', 'loi-nho-feat-phuong-anh-dao-1556531535', 0),
    ('rap-viet', 'cho-toi-lang-thang-1607511243', 1),
    ('rap-viet', 'bai-nay-chill-phet-1637380094', 2),
    ('rap-viet', 'nguoi-im-lang-gap-nguoi-hay-noi-1893717436', 3),
    ('rap-viet', 'exit-sign-1728886502', 4),
    ('rap-viet', 'khong-the-say-1728886495', 5),
    ('quoc-te', 'cruel-summer-1468058171', 0),
    ('quoc-te', 'the-fate-of-ophelia-1838810951', 1),
    ('quoc-te', 'lover-1468058173', 2),
    ('quoc-te', 'yesterday-1441164805', 3),
    ('quoc-te', 'let-it-be-1441164738', 4),
    ('quoc-te', 'and-i-love-her-1441164421', 5),
    ('quoc-te', 'how-you-like-that-1519364407', 6),
    ('quoc-te', 'as-if-it-s-your-last-1251249891', 7),
    ('quoc-te', 'jump-1824672652', 8),
    ('quoc-te', 'good-day-409076748', 9),
    ('quoc-te', 'love-wins-all-1726888402', 10),
    ('quoc-te', 'palette-feat-g-dragon-1229073310', 11),
    ('quoc-te', 'bai-1714141092', 12),
    ('quoc-te', 'bai-1443272208', 13),
    ('quoc-te', 'bai-1443337052', 14),
    ('khong-loi', 'fur-elise-693294522', 0),
    ('khong-loi', 'nocturne-op-9-no-2-1702316900', 1),
    ('khong-loi', 'tien-ve-sai-gon-1563138876', 2)
) as v(playlist_slug, song_slug, pos)
join public.playlists p on p.slug = v.playlist_slug
join public.songs s on s.slug = v.song_slug
on conflict do nothing;
