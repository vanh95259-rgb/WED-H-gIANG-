/* customer-bridge.js
 * Chỉ dùng cho bản demo trên cùng domain và cùng trình duyệt.
 * Admin và trang khách hàng đọc cùng localStorage key.
 * Không dùng localStorage để xác thực hoặc xử lý tiền thật.
 */
const DEMO_PLATFORM_KEY = 'demoPlatformDB_v1';

function readDemoPlatformData() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_PLATFORM_KEY) || 'null');
  } catch (error) {
    console.error('Không đọc được dữ liệu demo:', error);
    return null;
  }
}

// Ví dụ: gọi hàm này khi mở trang khách hàng để lấy hồ sơ demo.
function getDemoCustomer(customerId) {
  const db = readDemoPlatformData();
  if (!db) return null;
  return db.customers.find(customer => customer.id === customerId) || null;
}

// Ví dụ: lấy lịch sử nạp đã ghi nhận trong bản demo.
function getDemoDepositHistory(customerId) {
  const db = readDemoPlatformData();
  if (!db) return [];
  return db.deposits.filter(item => item.customerId === customerId);
}

// Lắng nghe thay đổi từ tab khác cùng origin.
window.addEventListener('storage', event => {
  if (event.key === DEMO_PLATFORM_KEY) {
    window.dispatchEvent(new CustomEvent('demo-platform-updated', {
      detail: readDemoPlatformData()
    }));
  }
});


// Lấy danh sách sản phẩm demo do Admin quản lý.
// Dùng cho trang thành viên cùng origin; chỉ đọc dữ liệu, không tạo giao dịch.
function getDemoProducts() {
  const db = readDemoPlatformData();
  if (!db || !Array.isArray(db.products)) return [];
  return db.products.map(product => ({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image || ''
  }));
}
