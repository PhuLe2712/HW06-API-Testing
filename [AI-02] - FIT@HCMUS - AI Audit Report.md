**Faculty of Information Technology (FIT) – Ho Chi Minh City University of Science (HCMUS)**

**CS423 / CSC13003 – Software Testing (AI-augmented · 2026)**

**AI POLICY · TEMPLATES — 2026 v1.0**
# AI Audit Report — 5-section Template per Artifact
*Mandatory appendix for every AI-assisted homework (HW#01–HW#06, and Seminar).*

*Adapted from Med Kharbach, PhD (2026) — AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0. This adaptation is prepared for FIT@HCMUS – CS423 / CSC15003 Software Testing course.*
## 1. Student Information


| Field | Value |
| --- | --- |
| Student name (printed): | LE MANH PHU |
| Student ID: | 23120325 |
| Class / Cohort: | CQ K2023 |
| Assignment ID (e.g., HW#00, HW#02): | HW#06 |
| Assignment date: | 07/12/2026 |
| AI tool(s) used: | Codex |
| AI tool(s) used: | [X ] Yes  [ ] No |
## 2. Instructions (read before filling)
Add one row per AI-generated artifact (test case, script, checklist, OpenAPI spec, JMeter plan, etc.).

Paste the verbatim prompt — DO NOT paraphrase.

Paste the verbatim AI output (or include a labelled screenshot in the report).

Tag the verdict: VALID / INVALID / INCOMPLETE.

Reasoning must cite a course slide, ISTQB section, or technical RFC.

Show the corrected artifact with the change highlighted.

Sample rows are in italic — replace them before submission.
## 3. Audit Table — one row per artifact


| (1) Prompt + Tool | (2) AI Output | (3) Verdict | (4) Reasoning (ISTQB) | (5) Student Fix |
| --- | --- | --- | --- | --- |
| **Artifact #1**Tool: CodexTime: 14:05 02/12/2026 Prompt: " Đọc yêu cầu FR-01 và tạo test case cho API đăng ký POST /api/register, có positive, negative và boundary cases.” " | AI tạo 38 test case  trong file excel tên Test Cases and Summary.csv (bao gồm (MãTC | Nguồn | Kỹ thuật kiểm thử | Kịch bản | Điều kiện trước | Request Body | Kết quả kỳ vọng |  Audit | Lý do Audit | INCOMPLTE  | ISTQB FL §4.2 và §4.3: cần phân vùng tương đương và kiểm tra giá trị biên. Bộ test còn thiếu một số tình huống đồng thời và xử lý trạng thái. | Xem lại đánh giá Audit, tự thêm 5 TC bổ sung |
| Artifact #2:Tool: CodexTime: 15:25 02/12/2026 Prompt: “ Xây dưng cấu hình environment và Postman collection json ”   | AI tạo 2 file collection.json và evironment.json ![](data:image/png;base64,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AACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAlRA2AgAAAACVEDYCAAAAAJUQNgIAAAAAFYj4/wHu5LksjZ5qjgAAAABJRU5ErkJggg==) | INCOMPLETE | Theo ISTQB CTFL v4.0.1, mục 5.3 – Test Implementation: Cần chuẩn bị đầy đủ testware trước khi thực thi kiểm thử, bao gồm Test Procedures, Test Data và Test Environment. AI đã tạo được Postman Collection và Environment theo yêu cầu, nhưng cần kiểm tra tính chính xác của cấu hình và khả năng sử dụng thực tế trước khi chạy test. | Em đã kiểm tra lại hai file `collection.json` và `environment.json`, xác nhận các request, URL, headers, body và environment variables phù hợp với API cần kiểm thử. Em cũng kiểm tra lại cấu hình trước khi chạy Newman để bảo đảm Collection sử dụng đúng Environment và các request có thể thực thi chính xác. |
| **Artifact** **#3** Tool: CodexTime: 20:59 02/12/2026Prompt:  “ FR09- Tạo test case cho POST /api/apply-coupon theo requirement, gồm điều kiện coupon, số tiền đơn hàng và giới hạn sử dụng, FR15- Tạo test case cho API POST /api/products. Kiểm tra dữ liệu sản phẩm, quyền Admin và các trường hợp bảo mật vào file excel vừa tạo” | AI tạo ra 40 TC cho coupon và 35 TC cho tạo sản phẩm ở trong file Test Cases and Summary.csv  |  INCOMPLeTE | ISTQB FL §4.2 và §4.3: cần phân vùng tương đương và kiểm tra giá trị biên. Bộ test còn thiếu một số tình huống đồng thời và xử lý trạng thái. | Bổ sung 5 case FR09-SA-001..005, trong đó SA-002 kiểm tra user_id trong body khác JWT identity và phát hiện IDOR.Bổ sung 5 case về role user, SQL injection kèm GET xác minh, Unicode, stored XSS và tên sản phẩm trùng.Review lại các Audit và lý do Audit |
| Artifact #4 Tool: CodexTime: 03/12/202611:41Prompt: “Giờ chuyển các Test Case đã thiết kế thành Postman Collection cho các API được chọn." | Các Collection phục vụ  FR-09 gốc, FR-09 Self-Added, FR-15 và FR-09 Data-Driven. | INCOMPLETE | ISTQB FL §5.3–§5.5: Test procedures và testware cần phản ánh đúng test conditions, test data và expected results. Collection có thể tồn tại nhưng vẫn cần kiểm tra request và assertion. | Kiểm tra method, URL, headers, body, pre-request script và test script. Chỉnh sửa các request không khớp với test case đã được duyệt. |
| Artifact #5 Tool: CodexTime: 14:0403/12/2026Prompt: "  Xây dựng dữ liệu kiểm thử theo nhiều trường hợp coupon để chạy Data-Driven Testing " | FR09_DataDriven_TestData.csv với Collection FR09_DataDriven_Coupons.json | INCOM PLETE | ISTQB FL §4.2–§4.3: Dữ liệu cần bao phủ các phân vùng tương đương và giá trị biên. Bộ dữ liệu phải có expected result phù hợp cho từng trường hợp. | Kiểm tra từng dòng CSV, đối chiếu dữ liệu đầu vào với điều kiện coupon và kết quả mong đợi. |
| Artifact #6 Tool: CodexTime: 21:3303/12/2026Prompt: "Hỗ trợ chạy Postman Collection bằng Newman và thu thập kết quả kiểm thử." | Newman 6.2.3 được sử dụng để thực thi các Collection và xuất báo cáo HTML, JSON, CLI log. FR-09 Data-Driven đạt 6/6 iteration PASS. | INCOMPLETE  | ISTQB FL §5.5: Test execution cần lưu kết quả thực tế và so sánh với expected result. Báo cáo thực thi cần được đối chiếu với từng test case. | Kiểm tra Newman report, xác minh các assertion và phân biệt PASS, FAIL, NOT EVALUABLE và BLOCKED. |
| Artifact #7 Tool: CodexTime: 22:0803/12/2026Prompt: " kiểm tra lỗi trong quá trình chạy CI và xử lý vấn đề cấu hình môi trường. " | Trong local dry-run, lỗi UTF-8 BOM khi đọc `FR15_Product_CRUD.postman_environment.json` đã được xử lý. Kết quả có 18 assertion failures. | INCOMPLETE  | ISTQB FL §5.5: Cần phân biệt lỗi cấu hình môi trường với lỗi thực tế của SUT. Assertion failure không tự động đồng nghĩa với lỗi của pipeline. | Kiểm tra lại Environment, database, request và assertion. Xác nhận 18 failures phản ánh lỗi FR-15 được kiểm thử, không phải deliberate-failure sample. |
| Artifact #8 Tool: CodexTime: 22:3106/12/2026Prompt: "Giúp tôi thiết lập GitHub Actions workflow để tự động chạy API test bằng Newman. " | Có workflow `.``github``/workflows/hw06-fr15-newman.yml` và scripts trong `tests/fr15/`. | INCOMPLETE | ISTQB FL §5.5: Test execution cần có môi trường và quy trình thực thi có thể lặp lại. Workflow tồn tại chưa đủ chứng minh pipeline chạy đúng trên GitHub Actions. | Kiểm tra YAML, đường dẫn collection, environment, database và lệnh Newman. Đối chiếu local dry-run với kết quả thực tế. |
| Artifact #9 Tool: CodexTime: 00:1107/12/2026Prompt: "Viết giúp tôi mainreport theo yêu cầu đề bài " | File MainReport.pdf | INCOMPLE | Trình bày đầy đủ và khá tốt  theo yêu cầu prompt | Xem lại cái bảng tổng kết kiểm thử, môi trường, pass failed của từng FR |
| Artifact #10 Tool: CodexTime: 1:3507/12/2026Prompt: "Viết giúp tôi AI_Test_Generator_Pseudocode " |  Mã giả -- AI Test Generator```
ALGORITHM AI_Test_Generator

INPUT:
    API_Documentation
    Functional_Requirements
    Source_Code
    Selected_API

OUTPUT:
    Approved_Test_Cases
    Test_Execution_Results
    Bug_Reports

BEGIN

    Tester cung cấp API_Documentation và Functional_Requirements

    Selected_API ← Tester lựa chọn API cần kiểm thử
    API_Information ← Analyze_API(Selected_API)

    Test_Conditions ← Identify_Test_Conditions(
        API_Information,
        Functional_Requirements
    )

    Draft_Test_Cases ← AI_Generate_Test_Cases(
        Test_Conditions,
        API_Information
    )


    REPEAT
        Audit_Result ← Tester_Review_And_Audit(
            Draft_Test_Cases,
            Functional_Requirements,
            Source_Code
        )

        IF Audit_Result = "NOT_ACCEPTED" THEN
            Draft_Test_Cases ← Tester_Edit_Add_Or_Remove_Test_Cases(
                Draft_Test_Cases
            )
        END IF

    UNTIL Audit_Result = "ACCEPTED"

    Approved_Test_Cases ← Draft_Test_Cases

    Postman_Collection ← Export_To_Postman(
        Approved_Test_Cases
    )
    Environment ← Prepare_Environment()

    Test_Execution_Results ← Run_Newman(
        Postman_Collection,
        Environment
    )

    Evidence ← Collect_Results(
        Test_Execution_Results
    )

    Classified_Results ← Tester_Classify_Results(
        Evidence
    )

    Bug_Reports ← Tester_Analyze_And_Report_Bugs(
        Classified_Results,
        Evidence
    )

    IF Bug_Reports có thông tin cần cải thiện THEN
        Draft_Test_Cases ← Improve_Test_Cases(
            Approved_Test_Cases,
            Bug_Reports
        )
    END IF

    RETURN Approved_Test_Cases,
           Test_Execution_Results,
           Bug_Reports

END
```## Giải thích các bước
1. **Cung cấp đầu vào:** Tester cung cấp tài liệu API, yêu cầu chức năng và source code liên quan.2. **Lựa chọn và phân tích API:** Tester chọn API cần kiểm thử; thông tin về endpoint, phương thức và dữ liệu đầu vào được phân tích.3. **Xác định điều kiện test:** Xác định các điều kiện và trường hợp cần kiểm thử dựa trên API và yêu cầu.4. **AI tạo Test Case nháp:** AI đề xuất Test Case gồm mã định danh, dữ liệu đầu vào, tiền điều kiện, kết quả mong đợi và request body.5. **Review và Audit:** Tester đối chiếu Test Case với yêu cầu và source code. Nếu chưa đạt, Tester chỉnh sửa, bổ sung hoặc loại bỏTest Case rồi review lại.6. **Export Test Case:** Các Test Case đã được duyệt được chuyển thành Postman Collection và chuẩn bị Environment.7. **Thực thi Newman:** Newman chạy Postman Collection trên môi trường kiểm thử đã cấu hình.8. **Thu thập kết quả:** Thu thập kết quả chạy test và bằng chứng liên quan.9. **Phân loại kết quả:** Tester đánh giá kết quả theo PASS hoặc FAILED như trong sơ đồ.10. **Mô tả lỗi và lập Bug Report:** Tester phân tích lỗi, tái hiện lỗi và ghi nhận bằng chứng. Feedback từ bước này có thể được dùng để cảithiện bộ Test Case ở lần review tiếp theo.## Phân công vai trò
---  Thành phần                          Trách nhiệm---  Tester                              Cung cấp tài liệu, chọn và phân                                   tích API, xác định/kiểm tra điều                                  kiện test, review và audit, chỉnh                                  sửa Test Case, phân loại kết quả và                                  lập Bug Report  AI                                  Hỗ trợ tạo Test Case nháp và hỗ trợ                                   cải thiện Test Case từ feedback  Postman                             Lưu trữ Test Case đã duyệt dưới                                   dạng Collection và cấu hình                                  Environment##   Newman                              Thực thi Postman Collection và trả                                   về kết quả chạy test
 | INCOMPLE | Theo ISTQB CTFL v4.0.1, mục 5.1 và 5.2, hoạt động Test Analysis và Test Design cần xác định đầy đủ test conditions và chuyển chúng thành test cases cụ thể. Mã giả đã mô tả được luồng tổng quát từ đầu vào, phân tích API đến xác định điều kiện kiểm thử, nhưng cần thể hiện rõ hơn các bước review, audit, thực thi và đánh giá kết quả để phản ánh đầy đủ quy trình kiểm thử. | Tôi đã kiểm tra và chỉnh sửa mã giả để phù hợp với quy trình thực tế Bổ sung vòng lặp Review và Audit để Tester kiểm tra, chỉnh sửa hoặc loại bỏ Test Case chưa đạt yêu cầu. Bổ sung bước tạo Postman Collection, cấu hình Environment, thực thi bằng Newman, thu thập kết quả và lập Bug Report. Đồng thời, làm rõ AI chỉ hỗ trợ tạo Test Case, còn Tester chịu trách nhiệm kiểm tra và xác nhận kết quả. |
## 4. Summary of AI Accuracy
Aggregate the verdicts from Section 3 and complete the table below.

| Metric | Count | Percentage |
| --- | --- | --- |
| Total AI-generated artifacts audited | 10 |  |
| VALID (correct, accepted as-is) | 0 | 0% |
| INVALID (wrong; rejected) | 0 | 0% |
| INCOMPLETE (acceptable after edits) | 10 | 100% |
## 5. Conclusion — When should AI be used (or not)?
Write 80–150 words describing patterns you observed. Where did AI shine? Where did AI fail? What is your recommendation for using AI in this kind of work in the future?

 Qua quá trình thực hiện bài, em nhận thấy AI hỗ trợ khá tốt trong việc tạo test case, xây dựng Postman Collection, cấu hình Environment và viết mã giả. AI giúp tiết kiệm thời gian và đưa ra nhiều trường hợp kiểm thử mà đôi khi em chưa nghĩ đến. Tuy nhiên, AI vẫn có những hạn chế như tạo test case chưa đầy đủ, expected result chưa chính xác hoặc đôi khi hiểu sai yêu cầu và kết quả kiểm thử. Một số nội dung AI đưa ra còn phải đối chiếu lại với source code và kết quả chạy thực tế. Theo em, nên sử dụng AI như một công cụ hỗ trợ Tester, không nên phụ thuộc hoàn toàn vào AI. Tester cần kiểm tra, chỉnh sửa và xác nhận mọi kết quả trước khi sử dụng. ________________________________________________________________________________

__________________________________________________________________________________________

__________________________________________________________________________________________

__________________________________________________________________________________________

__________________________________________________________________________________________

__________________________________________________________________________________________
## 6. Mandatory Disclosure (paste verbatim)
*"*
## 6. Mandatory Disclosure
The API testing test cases, Postman Collections, environment configurations, test data, pseudocode, and supporting files were initially generated or developed with the assistance of AI tools, primarily Codex. I reviewed, modified, and tested these artifacts to ensure they were suitable for the EShop application. The FR-01, FR-09, and FR-15 test cases were generated with AI assistance and reviewed through a human audit process. I personally checked the generated test cases against the API requirements and source code, added manual test cases, and corrected incomplete or invalid test cases where necessary. I also reviewed the Postman Collections, environment configurations, and test data, executed the API tests using Newman, and checked the execution results and supporting evidence. For the CI/CD workflow and regression testing, I reviewed the configurations and test reports to verify their results. I identified and documented bugs based on actual test execution and verified evidence. I wrote the AI Critique based on my own review of AI-generated outputs and the actual testing results. The detailed AI Audit Report is attached as Appendix A. I confirm that I did not use AI to generate any artifacts listed in the assignment's prohibited category.*"*
## Signature


| Student name (printed): | **LE MANH PHU** |
| --- | --- |
| Student ID: | 23120325 |
| Class / Cohort: | CQ K2023 |
| Course: | CS423 / CSC13003 – Software Testing |
| Instructor: | HO TUAN THANHTRUONG PHUOC LOC TRAN THI BICH HANH |
| Date: | 07/12/2026 |
| Signature: | PHU |
## References
Kharbach, M. (2026). AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0.

ISTQB Foundation Level Syllabus (latest version).

Hardman, P. (2025). A Post-AI Learning Taxonomy.

Fuster Rabella, M. (2025). OECD Education Working Paper No. 338.

Perkins, M., Roe, J., & Furze, L. (2025). AI Assessment Scale.

Anthropic (2025). Building reliable AI test agents — engineering blog.

DeepEval & Promptfoo documentation — testing frameworks for LLM systems.
