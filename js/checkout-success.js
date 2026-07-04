// checkout-success.html: 토스 결제 성공 리다이렉트 파라미터를 읽어
// confirm-payment Edge Function을 호출하고 결과를 보여준다.

document.addEventListener("DOMContentLoaded", async () => {
  const resultCard = document.getElementById("result-card");
  const params = new URLSearchParams(window.location.search);
  const paymentKey = params.get("paymentKey");
  const orderId = params.get("orderId");
  const amount = Number(params.get("amount"));

  const saved = sessionStorage.getItem(orderId);
  if (!paymentKey || !orderId || !amount || !saved) {
    resultCard.innerHTML = `
      <div class="result-icon">❌</div>
      <h2>주문 정보를 찾을 수 없습니다</h2>
      <a class="btn btn-primary" href="index.html">상품목록으로 돌아가기</a>
    `;
    return;
  }

  const { productName, productImageUrl } = JSON.parse(saved);

  const { data, error } = await supabaseClient.functions.invoke("confirm-payment", {
    body: { paymentKey, orderId, amount, productName, productImageUrl },
  });

  if (error || !data || !data.success) {
    const reason = (data && data.error) || (error && error.message) || "알 수 없는 오류";
    resultCard.innerHTML = `
      <div class="result-icon">❌</div>
      <h2>결제 확인에 실패했습니다</h2>
      <p class="page-desc">${reason}</p>
      <a class="btn btn-primary" href="index.html">상품목록으로 돌아가기</a>
    `;
    return;
  }

  sessionStorage.removeItem(orderId);
  resultCard.innerHTML = `
    <div class="result-icon">✅</div>
    <h2>결제가 완료되었습니다</h2>
    <p class="page-desc">${productName} · ${amount.toLocaleString("ko-KR")}원</p>
    <a class="btn btn-primary" href="my-payments.html">내 결제내역 보기</a>
  `;
});
