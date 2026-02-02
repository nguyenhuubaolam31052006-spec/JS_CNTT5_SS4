let account, password, idBook, col, row, quantity, price, year, luckyNumber;
let checkAccount = 0,
  even = 0,
  odd = 0,
  checkBook = 0,
  sum,
  checkLuckyNumber = 0;
let choice;
do {
  account = prompt(` Nhập tài khoản:`);
  password = prompt(` Nhập mật khẩu:`);
  checkAccount++;
  if (account === "admin" && password === "12345") {
    alert(` Đăng nhập thành công.`);
    do {
      choice = Number(
        prompt(`------MENU------
    1. Phân loại mã sách số sách(Chẵn/Lẻ) 
    2.Thiết kế bản đồ kho sách(Dạng lưới)
    3. Dự doán phí bảo trì sách theo năm
    4. Tìm mã số sách may mắn
    5. Thoát
    Mời bạn chọn chức năng từ 1 - 5:`),
      );
      switch (choice) {
        case 1:
          alert(` Nhập các mã số sách(Nhập 0 để dừng)`);
          do {
            if (idBook !== 0) {
              idBook = Number(prompt(` Nhập mã số sách`));
              checkBook++;
            }
            if (idBook % 2 == 0) {
              even++;
            } else {
              odd++;
            }
          } while (idBook !== 0);
          console.log(`---Kết quả phân loại mã sách---
            - Tổng số sách đã nhập là: ${checkBook - 1}
            - Số mã chẵn: ${even - 1}
            - Số mã lẻ: ${odd}`);
          break;
        case 2:
          row = Number(prompt(` Nhập số hàng của kho:`));
          col = Number(prompt(` Nhập số cột của kho`));
          for (let i = 1; i <= row; i++) {
            for (let j = 1; j <= col; j++) {
              if (i == j) {
                console.log(`[${i} - ${j}] Kệ ưu tiên`);
              } else {
                console.log(`[${i} - ${j}]`);
              }
            }
          }
          break;
        case 3:
          quantity = Number(prompt(` Nhập vào số lượng sách hiện có:`));
          price = Number(prompt(` Nhập vào phí hiện tại`));
          year = Number(prompt(` Nhập vào số năm dự đoán`));
          for (let i = 1; i <= year; i++) {
            price = price + price * 0.1;
            sum = price * quantity;
            console.log(` Năm ${i}: ${sum} VNĐ (đơn giá: ${price}/cuốn)`);
          }
          break;
        case 4:
          luckyNumber = prompt(
            ` Bạn muốn kiểm tra các mã sách từ 1 đến bao nhiêu? (Nhập N):`,
          );
          for (let i = 1; i <= luckyNumber; i++) {
            if (i % 3 == 0) {
              checkLuckyNumber++;
            }
          }
          alert(
            ` Tìm thấy ${checkLuckyNumber} mã may mắn. Xem chi tiết tại Console`,
          );
          console.log(` Tổng cộng có ${checkLuckyNumber} mã số may mắn.`);

          break;
        case 5:
          console.log(` Cảm ơn bạn đã sử dụng chương trình`);
          break;
        default:
          alert(` Vui lòng chọn chương trình từ 1 - 5`);
          break;
      }
    } while (choice !== 5);
    break;
  } else if (account !== "admin") {
    alert(` Bạn đã nhập sai tài khoản lần thứ ${checkAccount}`);
  } else {
    alert(` Bạn đã nhập sai mật khẩu lần thứ ${checkAccount}`);
  }
} while (checkAccount !== 3);
while (checkAccount === 3) {
  alert(` Tài khoản của bạn đã bị khóa`);
  break;
}