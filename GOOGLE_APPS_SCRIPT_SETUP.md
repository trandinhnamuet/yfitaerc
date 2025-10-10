# Setup Google Apps Script cho Contact Form

## Bước 1: Tạo Google Apps Script

1. Vào [Google Apps Script](https://script.google.com/)
2. Tạo project mới
3. Thay thế code mặc định bằng nội dung trong file `google-apps-script.js`
4. Lưu project với tên "Contact Form Handler"

## Bước 2: Deploy Web App

1. Click "Deploy" > "New deployment"
2. Chọn type: "Web app"
3. Settings:
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
4. Click "Deploy"
5. Copy URL được tạo (dạng: `https://script.google.com/macros/s/[SCRIPT_ID]/exec`)

## Bước 3: Cập nhật URL trong code

Trong file `app/api/contact/route.ts`, thay:
```typescript
const googleScriptUrl = 'https://script.google.com/macros/s/YOUR_ACTUAL_SCRIPT_ID/exec';
```

Bằng URL thực tế từ bước 2.

## Bước 4: Tạo Google Sheet

1. Tạo Google Sheet mới
2. Đặt tên các cột ở row 1:
   - A1: Timestamp
   - B1: Full Name
   - C1: Phone Number
   - D1: Email Address
   - E1: Interest
   - F1: Monthly Spend

## Bước 5: Liên kết Sheet với Script

1. Trong Google Apps Script, click "Extensions" > "Apps Script"
2. Trong code, đảm bảo tên sheet đúng (mặc định là 'Sheet1')
3. Nếu sheet có tên khác, sửa dòng:
   ```javascript
   var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('TÊN_SHEET_CỦA_BẠN');
   ```

## Test

Sau khi setup xong:
1. Mở website tại `http://localhost:3000`
2. Scroll xuống form "Liên hệ"
3. Điền thông tin và submit
4. Kiểm tra Google Sheet để xem dữ liệu có được thêm vào không

## Troubleshooting

- Nếu lỗi "Permission denied": Đảm bảo deploy với "Execute as: Me"
- Nếu không nhận được data: Kiểm tra tên sheet trong script
- Nếu vẫn lỗi: Xem logs trong Google Apps Script > "Execution"