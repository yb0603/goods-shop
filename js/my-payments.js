// my-payments.html: 비로그인 시 로그인 페이지로 보내고, 로그인 시 본인 결제내역만 렌더링.

document.addEventListener("DOMContentLoaded", async () => {
  const user = await getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const container = document.getElementById("payments-container");
  await renderPayments(container, { showEmailColumn: false });
});
