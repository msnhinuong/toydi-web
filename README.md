# Toydi web: bộ công cụ dựng & cập nhật

Nhánh `source` giữ công cụ và dữ liệu. Web đã build nằm ở nhánh `main` (GitHub Pages, toydi.vn).
Trang trên `main` là bản gốc; công cụ sửa đúng các phần dùng chung và đã được kiểm tra
khớp 100% với web hiện tại (thẻ sản phẩm 607/607, thẻ bài, header/footer 164/164, prices.json,
trang Cẩm nang, sitemap).

## Chuẩn bị
```
git clone -b main  https://github.com/msnhinuong/toydi-web toydi-web
git clone -b source https://github.com/msnhinuong/toydi-web toydi-src
pip install pyyaml pillow
```
Công cụ tìm web ở `../toydi-web` (hoặc đặt `TOYDI_SITE=/đường/dẫn`).

## Việc thường làm
| Việc | Lệnh |
|---|---|
| Đổi giá / tên / mô tả ngắn / nhãn / hết hàng | sửa `data/products.json` → `python3 tools/products.py sync` |
| Thêm sản phẩm | viết `content/products/<slug>.yml` → `python3 tools/new_product.py content/products/<slug>.yml --img anh.jpg` rồi sửa nội dung trang mới |
| Đăng / sửa bài Cẩm nang | viết `content/posts/<slug>.md` → `python3 tools/new_post.py content/posts/<slug>.md --cover bia.jpg` |
| Sửa header / footer mọi trang | sửa `partials/header.html` hoặc `partials/footer.html` (`{R}` = đường dẫn tương đối) → `python3 tools/sync_partials.py` |
| Ảnh đúng kích thước | `python3 tools/images.py blog|product <ảnh> <slug>` |

Sau mỗi lệnh: kiểm tra `git diff` ở `toydi-web`, commit và push `main`.
Bài tương tác (có khối `ve`) và các trang tiện ích được sửa trực tiếp trên HTML.

## Tệp
- `tools/lib.py`: thẻ sản phẩm, head, partials, prices.json
- `tools/posts.py`: thẻ bài, markdown → HTML, trang bài, trang Cẩm nang, sitemap, llms.txt
- `tools/products.py`, `tools/new_product.py`, `tools/new_post.py`, `tools/images.py`, `tools/sync_partials.py`
- `data/products.json` (85 sản phẩm), `data/posts.json` (68 bài, mới nhất trước)

## Tạm hết hàng
- Ankni (11/12/2026): nhãn cũ "RUNG THỤT", chip trang sp "RUNG THỤT"; slide hero cũ lưu ở data/hero-ankni-slide.html (slide đầu tiên).

## Feedback trên trang sản phẩm
- `python3 tools/feedback.py`: mỗi trang sản phẩm hiện tối đa 4 ảnh feedback, ưu tiên feedback đúng món (data/feedback.json), rồi món cùng danh mục, rồi feedback chung. Chạy lại sau khi thêm sản phẩm hoặc thêm ảnh feedback.

## Tóm tắt nhanh (Cẩm nang)
- `python3 tools/tldr.py [slug]`: chèn khung 3 ý chính sau đoạn mở bài. Tự lấy từ tiêu đề mục + câu đầu; sửa tay trong data/tldr.json. new_post.py tự chạy cho bài mới.
