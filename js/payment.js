// 토스페이먼츠 결제위젯(Payment Widget v2) 연동 공용 로직.
// index.html의 결제 모달 안에서 위젯을 렌더링하고 결제를 요청한다.

let currentWidgets = null;

async function openCheckout(product, user) {
  const modal = document.getElementById("checkout-modal");
  document.getElementById("checkout-image").src = product.imageUrl;
  document.getElementById("checkout-image").alt = product.name;
  document.getElementById("checkout-name").textContent = product.name;
  document.getElementById("checkout-price").textContent = formatKRW(product.price);
  document.getElementById("payment-method").innerHTML = "";
  document.getElementById("agreement").innerHTML = "";
  modal.style.display = "flex";

  const orderId = "order_" + crypto.randomUUID();
  sessionStorage.setItem(
    orderId,
    JSON.stringify({
      productName: product.name,
      productImageUrl: product.imageUrl,
      amount: product.price,
    })
  );

  const tossPayments = TossPayments(TOSS_CLIENT_KEY);
  currentWidgets = tossPayments.widgets({ customerKey: user.id });

  await currentWidgets.setAmount({ currency: "KRW", value: product.price });
  await Promise.all([
    currentWidgets.renderPaymentMethods({ selector: "#payment-method", variantKey: "DEFAULT" }),
    currentWidgets.renderAgreement({ selector: "#agreement", variantKey: "AGREEMENT" }),
  ]);

  const requestBtn = document.getElementById("request-payment-btn");
  requestBtn.onclick = async () => {
    try {
      await currentWidgets.requestPayment({
        orderId,
        orderName: product.name,
        successUrl: new URL("checkout-success.html", window.location.href).toString(),
        failUrl: new URL("checkout-fail.html", window.location.href).toString(),
        customerEmail: user.email,
      });
    } catch (err) {
      alert("결제 요청 중 오류가 발생했습니다: " + (err.message || err));
    }
  };

  document.getElementById("close-checkout-btn").onclick = () => {
    modal.style.display = "none";
  };
}
