let vay;
let laiSuat = 0.05;
do {
  vay = Number(prompt("Nhập số tiền vay (100 < số tiền < 1000 USD):"));
} while (isNaN(vay) || vay <= 100 || vay >= 1000);

let du = vay;
let nam = 1;

console.log("Số tiền vay ban đầu:", vay, "USD");
while (nam <= 10) {
  du = du * (1 + laiSuat);
  console.log("Năm", nam, "→ Số dư:", du.toFixed(2), "USD");

  if (du > vay * 2) {
    console.log("⚠️ Số dư đã vượt quá 2 lần số tiền vay! Dừng sớm.");
    break;
  }

  nam++;
}