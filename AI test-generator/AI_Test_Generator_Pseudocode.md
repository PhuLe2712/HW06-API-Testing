# Mã giả -- AI Test Generator


``` text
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
```

## Giải thích các bước

1.  **Cung cấp đầu vào:** Tester cung cấp tài liệu API, yêu cầu chức
    năng và source code liên quan.
2.  **Lựa chọn và phân tích API:** Tester chọn API cần kiểm thử; thông
    tin về endpoint, phương thức và dữ liệu đầu vào được phân tích.
3.  **Xác định điều kiện test:** Xác định các điều kiện và trường hợp
    cần kiểm thử dựa trên API và yêu cầu.
4.  **AI tạo Test Case nháp:** AI đề xuất Test Case gồm mã định danh, dữ
    liệu đầu vào, tiền điều kiện, kết quả mong đợi và request body.
5.  **Review và Audit:** Tester đối chiếu Test Case với yêu cầu và
    source code. Nếu chưa đạt, Tester chỉnh sửa, bổ sung hoặc loại bỏ
    Test Case rồi review lại.
6.  **Export Test Case:** Các Test Case đã được duyệt được chuyển thành
    Postman Collection và chuẩn bị Environment.
7.  **Thực thi Newman:** Newman chạy Postman Collection trên môi trường
    kiểm thử đã cấu hình.
8.  **Thu thập kết quả:** Thu thập kết quả chạy test và bằng chứng liên
    quan.
9.  **Phân loại kết quả:** Tester đánh giá kết quả theo PASS hoặc FAILED
    như trong sơ đồ.
10. **Mô tả lỗi và lập Bug Report:** Tester phân tích lỗi, tái hiện lỗi
    và ghi nhận bằng chứng. Feedback từ bước này có thể được dùng để cải
    thiện bộ Test Case ở lần review tiếp theo.

## Phân công vai trò

  -----------------------------------------------------------------------
  Thành phần                          Trách nhiệm
  ----------------------------------- -----------------------------------
  Tester                              Cung cấp tài liệu, chọn và phân
                                      tích API, xác định/kiểm tra điều
                                      kiện test, review và audit, chỉnh
                                      sửa Test Case, phân loại kết quả và
                                      lập Bug Report

  AI                                  Hỗ trợ tạo Test Case nháp và hỗ trợ
                                      cải thiện Test Case từ feedback

  Postman                             Lưu trữ Test Case đã duyệt dưới
                                      dạng Collection và cấu hình
                                      Environment

  Newman                              Thực thi Postman Collection và trả
                                      về kết quả chạy test
  -----------------------------------------------------------------------


