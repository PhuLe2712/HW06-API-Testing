# Bộ nộp HW06 – Kiểm thử API (`23120325`)

**Mã sinh viên:** 23120325  
**Đề tài:** HW06-AI – Kiểm thử API có hỗ trợ AI  
**Các chức năng:** FR-01 (Pool A), FR-09 (Pool B), FR-15 (Pool C)  
**Ngày cập nhật:** 06/12/2026  
**Mức tự đánh giá đề xuất:** `90/100`

## Bảng tổng kết kiểm thử 

| Chức năng | Số Test Case | AI tạo | SV tự bổ sung | Kết quả thực thi trên DB cô lập |
|---|---:|---:|---:|---|
| **FR-01 – Đăng ký** (`POST /api/register`) | 43 | 38 | 5 | **14 PASS, 18 FAIL, 10 NOT EVALUABLE, 1 BLOCKED** *(cổng 3005, DB mới 2 -> 47 row)* |
| **FR-09 – Coupon** (`POST /api/apply-coupon`) | 40 | 40 | 0 | **16 PASS, 7 VALID+FAIL (13 FAIL raw), 12 NOT EVALUABLE sau audit, 5 INVALID** *(cổng 3006)* |
| **FR-09 – Tự thêm (`FR09-SA-001..005`)** | 5 (6 req) | 0 | 5 | **3 PASS (`SA-003`, `SA-004A/B`), 3 FAIL (`SA-001`, `SA-002` IDOR mới, `SA-005`)** *(cổng 3006)* |
| **FR-15 – Tạo sản phẩm** (`POST /api/products`) | 40 | 35 | 5 | **10 PASS, 18 FAIL, 12 NOT EVALUABLE** *(cổng 3004, 40 POST + 50 GET đọc lại)* |
| **Tổng cộng 3 API** | **128** | **113** | **15** | **Không cộng gộp thô giữa các FR do khác cơ sở audit; xem chi tiết từng bộ** |

## Tích hợp CI/CD (GitHub Actions + Newman)

- Báo cáo chi tiết cấu hình và quy trình: [CI_CD_Report.md](./CI_CD_Report.md)
- Workflow bộ FR-15 đầy đủ (40 cases): [hw06-fr15-newman.yml](./.github/workflows/hw06-fr15-newman.yml)
- Workflow CI Baseline Regression (37 verified PASS cases — All-PASS / Controlled 1-FAIL demo): [hw06-ci-baseline-newman.yml](./.github/workflows/hw06-ci-baseline-newman.yml)

## Bảng tự đánh giá đề xuất

| Tiêu chí | Điểm tối đa | Điểm đề xuất | 
|---|---:|---|
| API 1 – FR-01 full pipeline | 30 | 30 | 
| API 2 – FR-09 full pipeline | 30 | 30 | 
| API 3 – FR-15 full pipeline | 30 | 30 | 
| Agent Skills / Test Generator | 10 | 0 | 
| **Tổng** | **100** | **90** | 
