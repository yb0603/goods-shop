// index.html: 상품 그리드를 그리고, "구매하기" 클릭을 처리한다.

function formatKRW(amount) {
  return amount.toLocaleString("ko-KR") + "원";
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = PRODUCTS.map(
    (p) => `
    <div class="product-card">
      <img src="${p.imageUrl}" alt="${p.name}" loading="lazy">
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${formatKRW(p.price)}</div>
        <button class="btn btn-primary" data-buy="${p.id}">구매하기</button>
      </div>
    </div>
  `
  ).join("");

  grid.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-buy]");
    if (!btn) return;

    const user = await getCurrentUser();
    if (!user) {
      window.location.href = "login.html";
      return;
    }

    const product = PRODUCTS.find((p) => p.id === btn.dataset.buy);
    openCheckout(product, user);
  });
}

document.addEventListener("DOMContentLoaded", renderProducts);
