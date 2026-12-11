# Gói demo Trang quản trị /admin

## Nội dung
- `admin.html`: giao diện quản trị responsive cho máy tính và điện thoại.
- `customer-bridge.js`: đoạn JavaScript mẫu để trang khách hàng đọc dữ liệu demo dùng chung.
- Trang **Sản phẩm** trong Admin: Admin chính có thể tải ảnh từ máy tính, thêm/sửa/xóa tên và giá sản phẩm demo.

## Chạy thử
1. Đặt `admin.html` tại đường dẫn `/admin/index.html` trên máy chủ web tĩnh của bạn.
2. Đăng nhập bằng tài khoản demo:
   - Admin: `admin` / `AdminDemo!2026`
   - Nhân viên: `staff` / `StaffDemo!2026`
3. Trang khách hàng và trang Admin phải cùng origin (cùng giao thức, tên miền và cổng) để chia sẻ localStorage.

## Tích hợp trang khách hàng
Thêm vào trang khách hàng:
```html
<script src="/customer-bridge.js"></script>
```
Sau đó gọi `getDemoCustomer('CUS1001')` hoặc `getDemoDepositHistory('CUS1001')` để đọc dữ liệu minh họa. Hãy thay mã khách hàng mẫu bằng ID phiên đăng nhập demo của ứng dụng.

## Giới hạn bảo mật
Đây là prototype front-end. Dữ liệu nằm trong localStorage của trình duyệt, không đồng bộ giữa thiết bị/người dùng khác nhau và có thể bị người dùng sửa. Đăng nhập demo không phải xác thực an toàn. Không lưu mật khẩu thật, số tài khoản đầy đủ, giấy tờ định danh hoặc dữ liệu nhạy cảm. Không kết nối thanh toán thật, không tự động cộng/trừ số dư. Trước khi vận hành cần backend, cơ sở dữ liệu, xác thực máy chủ, phân quyền phía server, nhật ký bất biến, HTTPS và quy trình đối soát giao dịch.


## Quản lý sản phẩm demo
1. Đăng nhập bằng tài khoản Admin chính.
2. Mở mục **Sản phẩm** ở thanh điều hướng.
3. Nhập tên, giá hiển thị và chọn ảnh từ máy tính (JPG/PNG/WebP/GIF, tối đa 5 MB).
4. Bấm **Thêm sản phẩm**. Ảnh sẽ được thu nhỏ và lưu cùng dữ liệu demo trong localStorage.
5. Dùng nút **Sửa** hoặc **Xóa** trên thẻ sản phẩm để quản lý danh sách.

Trang thành viên cùng origin có thể đọc danh sách sản phẩm bằng `getDemoProducts()` sau khi nạp `customer-bridge.js`. Ví dụ:
```js
const products = getDemoProducts();
```
Ảnh và sản phẩm chỉ được chia sẻ trong cùng trình duyệt, cùng origin. Muốn đồng bộ nhiều người dùng hoặc thiết bị cần backend và cơ sở dữ liệu thật.
