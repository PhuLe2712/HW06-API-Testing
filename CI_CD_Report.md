# Báo cáo tích hợp CI/CD với GitHub Actions & Newman (HW06)

**Repository:** `https://github.com/PhuLe2712/HW06-API-Testing`  
**SUT:** `https://github.com/ttbhanh/eshop-sut`  
**Mã sinh viên:** `23120325`  
**Trạng thái hiện tại:** Đã hoàn tất cấu hình workflow, script chuẩn bị môi trường và collection ở mức file cấu hình (Giai đoạn 3); **chưa chạy dry-run Giai đoạn 4 và chưa đẩy lên GitHub Actions thực tế**, do đó chưa có URL hay ảnh chụp lượt chạy thật.

---

## 1. Mục tiêu CI/CD

- Tự động hóa kiểm thử API của hệ thống EShop (`ttbhanh/eshop-sut`) mỗi khi có sự kiện `push`, `pull_request`, hoặc chạy thủ công `workflow_dispatch`.
- Chạy Newman trên môi trường cô lập hoàn toàn với database khởi tạo mới cho từng job, không ảnh hưởng dữ liệu thật.
- Bảo đảm exit code của GitHub Actions phản ánh trung thực kết quả PASS/FAIL của Newman, đồng thời luôn lưu báo cáo JSON và HTML (`htmlextra`) thành Artifacts để truy vết (đã che JWT).

---

## 2. Kiến trúc Pipeline

Pipeline được tách thành **hai workflow độc lập** nhằm bảo đảm tính trung thực tuyệt đối:

1. **Workflow 1 — FR-15 Full Audited Suite (`.github/workflows/hw06-fr15-newman.yml`):**
   - Chạy **nguyên bản toàn bộ 40 test cases đã audit** của FR-15 (`tests/fr15/FR15_Product_CRUD.postman_collection.json`).
   - Trên SUT `ttbhanh/eshop-sut` nguyên bản, bộ FR-15 phát hiện **18 lỗi thật** (thiếu validation đầu vào và thiếu kiểm tra quyền Admin), do đó workflow này phản ánh trung thực trạng thái **FAIL (18 failures)**. Tuyệt đối không xóa test case hay tắt assertion để làm xanh giả.

2. **Workflow 2 — CI Baseline Regression (`.github/workflows/hw06-ci-baseline-newman.yml`):**
   - Chạy **bộ hồi quy cơ sở gồm 37 test cases (`tests/ci-demo/CI_Baseline_Regression.postman_collection.json`)** được trích xuất nguyên văn từ các test case đã xác nhận `PASS` trên seed mặc định của `ttbhanh/eshop-sut` (`14 FR-01 + 13 FR-09 + 10 FR-15`).
   - Phục vụ hai lượt chạy minh chứng pipeline theo yêu cầu đề bài:
     - **Lần chạy 1 (All-PASS):** `demoSingleFail = false` → 37/37 PASS (exit code `0`).
     - **Lần chạy 2 (Demo 1 FAIL có chủ đích):** `demoSingleFail = true` (hoặc `workflow_dispatch` input `demo_single_fail=true`) → chèn 1 dòng precondition vào DB tạm khiến đúng 1 test case `FR09-002` FAIL, 36 test cases còn lại PASS (exit code `1`).
   - *Phạm vi công bố minh bạch:* Bộ 37 cases là **CI Baseline Regression Suite** (tập hợp con tương thích seed mặc định để kiểm tra hồi quy pipeline), **không** thay thế hay đại diện cho toàn bộ 128 test cases của 3 API.

```text
push / pull_request / workflow_dispatch
   ├─► Checkout PhuLe2712/HW06-API-Testing
   ├─► Checkout ttbhanh/eshop-sut (nguyên bản, không sửa source)
   ├─► Setup Node.js 20 + npm ci (backend)
   ├─► Validate collection JSON + headers X-Student-Id + pm.test
   ├─► Copy backend sang $RUNNER_TEMP/sut-*-runtime (database.sqlite sạch)
   ├─► Start `node server.js` (port 3000) & chờ log seed + curl /api/products
   ├─► [Nếu demo 1-FAIL] Nạp 1 dòng coupon_usage(BIGBUY, user_id=901) vào DB tạm
   ├─► Sinh ephemeral JWT env ($RUNNER_TEMP/*-ci-environment.json)
   ├─► Run Newman (--reporters cli,json,htmlextra, continue-on-error: true)
   ├─► Stop backend + Redact JWT trong mọi file báo cáo
   ├─► Upload Artifacts (ci-*-results + backend log) [if: always()]
   └─► Kiểm tra outcome Newman -> exit 1 nếu FAIL, exit 0 nếu PASS
```

---

## 3. Các bước thực thi Workflow

1. **Checkout mã nguồn kiểm thử & SUT:** Tải kho bài tập của sinh viên và kho gốc `ttbhanh/eshop-sut` vào `_sut/eshop-sut`.
2. **Thiết lập Node.js 20 & cài dependencies:** Dùng `actions/setup-node@v4` (`node-version: '20'`) và chạy `npm ci` trong `_sut/eshop-sut/backend`.
3. **Kiểm tra hợp lệ collection (`validate-collection.cjs` / `validate-baseline.cjs`):** Xác minh đủ số lượng request (`40` cho FR-15, `37` cho Baseline), mã duy nhất, có `X-Student-Id: 23120325` (hoặc `{{studentId}}`), và có `pm.test`.
4. **Cô lập runtime & database:** Copy `package.json`, `server.js`, `database.js` sang `$RUNNER_TEMP/sut-*-runtime/`, symlink `node_modules`, đảm bảo không tồn tại `database.sqlite` cũ.
5. **Khởi động backend & kiểm tra readiness:** Chạy nền `node server.js`, đợi tối đa 30 giây tới khi log có cả `Database initialized and seeded (Phase 2).` lẫn `Server is running on http://localhost:3000` và `curl --fail http://127.0.0.1:3000/api/products` trả HTTP 200.
6. **Áp dụng precondition demo (chỉ ở Workflow Baseline khi bật demo 1-FAIL):** Chạy `tests/ci-demo/apply-demo-precondition.cjs` trên DB tạm.
7. **Tạo environment tạm thời:** Chạy `prepare-environment.cjs` / `prepare-baseline-env.cjs` để đọc `SECRET_KEY` từ `_sut/eshop-sut/backend/server.js`, ký JWT trong bộ nhớ và xuất ra `$RUNNER_TEMP/` (không in ra log).
8. **Cài Newman & chạy kiểm thử:** Cài `newman@6` và `newman-reporter-htmlextra` vào `$RUNNER_TEMP/newman-tools`, chạy collection với `continue-on-error: true`.
9. **Dừng backend, che JWT & Upload Artifacts (`if: always()`):** Dừng PID backend, chạy `tests/fr15/redact-reports.cjs` che `[REDACTED_JWT]`, upload thư mục báo cáo và log backend.
10. **Giữ nguyên exit code:** Nếu `steps.newman.outcome == 'failure'`, bước cuối chạy `exit 1` để job thất bại đúng thực tế.

---

## 4. Cấu hình GitHub Actions

- **FR-15 Full Audited Suite:** `.github/workflows/hw06-fr15-newman.yml`
- **CI Baseline Regression:** `.github/workflows/hw06-ci-baseline-newman.yml`
- Quyền tối thiểu: `permissions: contents: read`.
- Timeout: `15` phút/job trên `runs-on: ubuntu-latest`.

---

## 5. Lệnh chạy Newman

- **FR-15 Full Suite (40 cases):**
  ```bash
  "$RUNNER_TEMP/newman-tools/node_modules/.bin/newman" run \
    tests/fr15/FR15_Product_CRUD.postman_collection.json \
    --environment "$RUNNER_TEMP/fr15-ci-environment.json" \
    --reporters cli,json,htmlextra \
    --reporter-json-export ci-results/FR15_Newman_Report.json \
    --reporter-htmlextra-export ci-results/FR15_Newman_Report.html
  ```
- **CI Baseline Regression (37 cases):**
  ```bash
  "$RUNNER_TEMP/newman-tools/node_modules/.bin/newman" run \
    tests/ci-demo/CI_Baseline_Regression.postman_collection.json \
    --environment "$RUNNER_TEMP/baseline-ci-environment.json" \
    --reporters cli,json,htmlextra \
    --reporter-json-export ci-baseline-results/Baseline_Newman_Report.json \
    --reporter-htmlextra-export ci-baseline-results/Baseline_Newman_Report.html
  ```

---

## 6. Cấu hình môi trường và Database

- **Môi trường:**
  - `baseUrl`: `http://localhost:3000` (cổng mặc định của `ttbhanh/eshop-sut`).
  - `studentId`: `23120325`.
  - Các biến JWT (`validAdminJwt`, `validUserJwt`, `valid_jwt`) trong repo luôn để rỗng (`""`) và chỉ được tạo động trong `$RUNNER_TEMP/` lúc runtime.
- **Database độc lập:**
  - Backend chạy trong thư mục tạm `$RUNNER_TEMP/sut-*-runtime/`, tạo mới `database.sqlite` với seed gốc của `ttbhanh/eshop-sut` (`3` categories, `2` users, `5` products, `4` coupons: `SAVE10`, `BIGBUY`, `VIP100`, `EXPIRED`, và `coupon_usage` rỗng).
  - Không bao giờ mở ghi hoặc commit database thật từ máy local.

---

## 7. Mô tả Lần chạy 1 — Toàn PASS (CI Baseline Regression)

- **Phạm vi:** Chạy `hw06-ci-baseline-newman.yml` với `demoSingleFail = false` (mặc định trên nhánh `main`) cho **37 test cases đã xác nhận PASS** (`14 FR-01 + 13 FR-09 + 10 FR-15`).
- **Kết quả kỳ vọng khi chạy:** `37/37` test cases PASS, exit code `0` (trạng thái xanh).
- **Trạng thái thực tế:** *Chưa chạy trên GitHub Actions (sẽ cập nhật sau khi chạy dry-run và push lên GitHub).*

---

## 8. Mô tả Lần chạy 2 — Có đúng một Test FAIL (Lần chạy demo có chủ đích)

- **Phạm vi & tính chất:** Đây là **lần chạy demo có chủ đích** dùng **cùng nguyên vẹn 37 test cases của `CI_Baseline_Regression.postman_collection.json`** (không sửa assertion, không sửa expected result, không tắt assertion).
- **Cơ chế dữ liệu đầu vào (Precondition Input):**
  - Trong `ttbhanh/eshop-sut`, coupon `BIGBUY` có `max_uses_per_user = 1` và chỉ được sử dụng bởi duy nhất `FR09-002` trong bộ 37 cases.
  - Khi bật chế độ demo (`demoSingleFail = true` trên nhánh demo hoặc `workflow_dispatch` input `demo_single_fail=true`), script `tests/ci-demo/apply-demo-precondition.cjs` chèn `1` bản ghi vào bảng `coupon_usage` cho `(BIGBUY, user_id = 901)` trong database tạm trước khi chạy Newman.
  - Khi Newman gửi `FR09-002`, backend kiểm tra `usage_count (1) >= max_uses_per_user (1)` và trả `HTTP 400` (`"Bạn đã sử dụng mã này 1 lần (đã đạt giới hạn)"`), làm assertion của `FR09-002` thất bại thật; **36 test cases còn lại không bị ảnh hưởng và PASS 100%**, exit code = `1` (trạng thái đỏ).
- **Trạng thái thực tế:** *Chưa chạy trên GitHub Actions (sẽ cập nhật sau khi chạy trên nhánh demo).*

---

## 9. Vị trí chèn ảnh minh chứng

> *(Chưa chèn ảnh vì chưa thực hiện chạy thật trên GitHub Actions.)*

- **Ảnh minh chứng Lần chạy 1 (All-PASS – Baseline 37/37 PASS):**
  - `[CHỜ BỔ SUNG SAU KHI CHẠY THẬT: screenshots/ci_run_01_all_pass.png]`
- **Ảnh minh chứng Lần chạy 2 (1 FAIL có chủ đích – `FR09-002` FAIL / 36 PASS):**
  - `[CHỜ BỔ SUNG SAU KHI CHẠY THẬT: screenshots/ci_run_02_one_fail.png]`
- **Ảnh minh chứng FR-15 Full Suite (40 cases, 18 failures – tùy chọn bổ sung):**
  - `[CHỜ BỔ SUNG SAU KHI CHẠY THẬT: screenshots/ci_run_fr15_full.png]`

---

## 10. Đường dẫn GitHub Actions của hai lần chạy

- **Lần chạy 1 (All-PASS):** `[CHỜ BỔ SUNG URL THẬT SAU KHI CHẠY TRÊN GITHUB ACTIONS]`
- **Lần chạy 2 (Demo 1 FAIL có chủ đích):** `[CHỜ BỔ SUNG URL THẬT SAU KHI CHẠY TRÊN GITHUB ACTIONS]`
- **Lượt chạy FR-15 Full Suite (40 cases, tham chiếu):** `[CHỜ BỔ SUNG URL THẬT SAU KHI CHẠY TRÊN GITHUB ACTIONS]`

---

## 11. Các hạn chế và lỗi còn tồn tại

1. **Lỗi thực tế của backend EShop (`ttbhanh/eshop-sut`):**
   - Bộ **FR-15 đầy đủ (40 cases)** vẫn còn **18 assertions FAIL** do `POST /api/products` chưa kiểm tra validation tên/giá/`category_id` và chưa kiểm tra JWT/quyền Admin. Do đó `hw06-fr15-newman.yml` sẽ tiếp tục báo FAIL cho tới khi SUT được sửa.
   - Các lỗi của **FR-01** (18 FAIL) và **FR-09** (7 `VALID+FAIL` + 3 `FR09-SA` FAIL) cũng vẫn tồn tại trên SUT nguyên bản.
2. **Giới hạn phạm vi Baseline:** 3 ca PASS của FR-09 phụ thuộc dữ liệu ngoài seed mặc định (`FR09-008` dùng `INACTIVE-HW06`, `FR09-024` và `FR09-029` cần sẵn `coupon_usage`) không được đưa vào Baseline để tránh sai lệch khi chạy trên `ttbhanh/eshop-sut` nguyên bản.
3. **Chưa có bằng chứng chạy thực tế:** File này được lập ở Giai đoạn 3; chưa chạy dry-run Giai đoạn 4 và chưa đẩy lên GitHub để lấy run URL/ảnh chụp thật.
