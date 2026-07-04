// admin.html: admin@admin.com 계정만 접근 가능 (실제 보안은 DB RLS가 담당, 이건 UX 가드).

document.addEventListener("DOMContentLoaded", async () => {
  const user = await getCurrentUser();
  if (!isAdmin(user)) {
    window.location.href = "index.html";
    return;
  }

  const container = document.getElementById("payments-container");
  await renderPayments(container, { showEmailColumn: true });
});
