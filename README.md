# LSTS Web Academy

Môi trường học HTML & CSS cho học sinh lớp 9 Lawrence S. Ting School, xây dựng theo hành trình **WHY → WHAT → HOW → CREATE → PUBLISH → SHARE**.

## Chạy dự án

Yêu cầu Node.js 22+. Cài thư viện bằng `npm ci`, chạy cục bộ với `npm run dev`, kiểm tra bản phát hành bằng `npm test`.

## Chức năng hiện có

- Trang chủ, lộ trình 16 tiết và mục tiêu KUD cho từng bài.
- Lesson Engine mẫu với bảy chặng học tập.
- Code Playground HTML/CSS với live preview, reset và export.
- F.E.A.T. Project Studio, checklist xuất bản và hướng dẫn minh chứng.
- My Progress dùng localStorage, backup JSON và bản in/PDF qua trình duyệt.
- Light/Dark mode, responsive và điều hướng bàn phím cơ bản.

## Xuất bản

Dự án có thể build thành site tĩnh bằng `npm run build:github`. Mỗi lần cập nhật nhánh `main`, GitHub Actions kiểm tra và triển khai tự động lên GitHub Pages tại `https://huynhbaothienlsts.github.io/LSTSWebAcademy/`.
