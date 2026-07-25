// ==========================================
// BÀI 2: VÒNG QUAY MAY MẮN CỦA SÓC NHÍ
// ==========================================

const readline = require("readline");

// Hàm xử lý chính: Đếm và in ra kết quả
function countPrizes(spins) {
  // 1. Tạo 4 biến đếm ban đầu bằng 0
  let hatDe = 0;
  let tao = 0;
  let keoMat = 0;
  let hopQua = 0;

  // 2. Lặp qua từng con số Sóc Nhí quay được
  for (let i = 0; i < spins.length; i++) {
    let num = parseInt(spins[i]);

    // 3. Phân loại theo khoảng xác suất
    if (num >= 1 && num <= 40) {
      hatDe = hatDe + 1;
    } else if (num >= 41 && num <= 70) {
      tao = tao + 1;
    } else if (num >= 71 && num <= 90) {
      keoMat = keoMat + 1;
    } else if (num >= 91 && num <= 100) {
      hopQua = hopQua + 1;
    }
  }

  // 4. In kết quả ra màn hình
  console.log("Hat de: " + hatDe);
  console.log("Tao: " + tao);
  console.log("Keo mat: " + keoMat);
  console.log("Hop qua: " + hopQua);
}

// ==========================================
// ĐỌC DỮ LIỆU TỪ BÀN PHÍM (INPUT)
// ==========================================

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let lines = [];

rl.on("line", function (line) {
  if (line.trim() !== "") {
    lines.push(line.trim());
  }
});

rl.on("close", function () {
  if (lines.length === 0) return;

  // Dòng 1: N (Số lần quay) - Thực ra bài này ta không cần dùng biến N
  // vì độ dài mảng spins ở dòng 2 đã bằng N rồi.
  
  // Dòng 2: Mảng các con số quay được
  let spins = lines[1].split(" ");
  
  // Gọi hàm xử lý
  countPrizes(spins);
}); 
