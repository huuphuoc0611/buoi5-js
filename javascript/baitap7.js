
function so(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}
console.log("Các số nguyên tố từ 2 đến 100 là:");

for (let i = 2; i <= 100; i++) {
  if (so(i)) {
    console.log(i);
  }
}
