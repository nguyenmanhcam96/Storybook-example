# 01 · Project chưa cài Storybook (stories đã viết sẵn)

Project Angular có sẵn component và các file `*.stories.ts` (kể cả story trống, interaction test), nhưng CHƯA có Storybook: chưa có `.storybook/`, chưa có package Storybook, chưa có target trong `angular.json`.

## Demo live
1. `npm install`
2. `git init && git add -A && git commit -m init` (để xem `git diff` sau khi CLI chạy)
3. `npm create storybook@latest` (chọn Recommended)
4. `git status` / `git diff`: giới thiệu `.storybook/main.ts`, `preview.ts`, `angular.json`, `package.json`
5. `npm run storybook`, mở http://localhost:6006: các story viết sẵn xuất hiện trong sidebar

## Stories có sẵn
- `UI/Badge`: file `badge.stories.ts` chỉ có story trống `Blank`, kèm gợi ý story để gõ thêm live.
- `UI/Button`: Primary (trống), các biến thể, `Loading`, `EmitsClickEvent`, `DisabledDoesNotEmit` (interaction test).
- `UI/Input`: các trạng thái, `TypingEmitsValue`, `ShowsErrorMessage` (interaction test).
- `Features/Register`: form và page với mock API, nhiều story có `play`.

Ghi chú: `.stories.ts` import `@storybook/angular` và `storybook/test` nên editor sẽ báo lỗi cho đến khi CLI cài xong package. `ng build` của app không bị ảnh hưởng vì không import các file này.
