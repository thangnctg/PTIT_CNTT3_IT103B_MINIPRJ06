let attempts = 0;
let hasAccess = false;

while (attempts < 3) {
  let uName = prompt("Tên đăng nhập:");
  let uPass = prompt("Mật khẩu:");

  if (uName === "admin" && uPass === "12345") {
    alert("Đăng nhập thành công!");
    hasAccess = true;
    break;
  }
  
  attempts++;
  if (uName !== "admin") {
    alert(`Sai tài khoản! Còn ${3 - attempts} lần thử.`);
  } else {
    alert(`Sai mật khẩu! Còn ${3 - attempts} lần thử.`);
  }
}

if (hasAccess) {
  let library = ["Toán", "Văn", "Anh"];
  let isRunning = true;

  while (isRunning) {
    let menuText = `--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Vui lòng chọn (1-7):`;

    let opt = Number(prompt(menuText));

    if (opt === 1) {
      let rawData = prompt("Nhập danh sách tên sách (cách nhau bởi dấu phẩy):");
      if (rawData) {
        let items = rawData.split(",");
        let count = 0;
        for (let item of items) {
          let cleanItem = item.trim();
          if (cleanItem) {
            library.push(cleanItem);
            count++;
          }
        }
        alert(`Đã thêm thành công ${count} cuốn sách mới.`);
      }
    } 
    else if (opt === 2) {
      console.clear();
      console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");
      if (library.length === 0) {
        console.log("Thư viện hiện đang trống.");
      } else {
        library.forEach((val, idx) => {
          console.log(`${idx + 1}. ${val}`);
        });
      }
      alert("Danh sách đã được in ra console (F12).");
    } 
    else if (opt === 3) {
      let query = prompt("Nhập tên cuốn sách cần tìm:");
      let pos = library.indexOf(query);
      if (pos !== -1) {
        alert(`Sách "${query}" được tìm thấy tại vị trí số ${pos} trong mảng.`);
      } else {
        alert(`Không tìm thấy sách "${query}" trong kho.`);
      }
    } 
    else if (opt === 4) {
      let target = prompt("Nhập tên sách cần sửa:");
      let location = library.indexOf(target);
      if (location !== -1) {
        let replacement = prompt(`Tìm thấy sách "${target}". Nhập tên mới:`);
        if (replacement) {
          library[location] = replacement;
          alert("Cập nhật thành công!");
        }
      } else {
        alert("Sách không tồn tại để sửa.");
      }
    } 
    else if (opt === 5) {
      library.reverse();
      console.clear();
      console.log("--- KỆ SÁCH SAU KHI ĐẢO NGƯỢC ---");
      for (let i = 0; i < library.length; i++) {
        console.log(`Vị trí index [${i}]: ${library[i]}`);
      }
      alert("Thứ tự trên kệ đã thay đổi. Kiểm tra console.");
    } 
    else if (opt === 6) {
      let extraData = ["Sách Kỹ Năng", "Truyện Tranh"];
      library = [...library, ...extraData];
      alert("Đã gộp kho sách từ chi nhánh khác thành công.");
    } 
    else if (opt === 7) {
      alert("Hẹn gặp lại!");
      isRunning = false;
    } 
    else {
      alert("Lựa chọn không hợp lệ!");
    }
  }
} else {
  alert("Tài khoản đã bị khóa!");
}