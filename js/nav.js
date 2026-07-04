// 모든 페이지 상단의 <header id="nav"></header>에 네비게이션을 렌더링한다.
// admin@admin.com으로 로그인한 경우에만 "관리자" 메뉴를 추가로 보여준다 (UX용, 진짜 보안은 DB의 RLS가 담당).

async function renderNav() {
  const navEl = document.getElementById("nav");
  if (!navEl) return;

  const user = await getCurrentUser();

  const links = [`<a href="index.html">상품목록</a>`];

  if (user) {
    links.push(`<a href="my-payments.html">내 결제내역</a>`);
    if (isAdmin(user)) {
      links.push(`<a href="admin.html" class="nav-admin">관리자</a>`);
    }
    links.push(`<button id="nav-logout-btn">로그아웃</button>`);
  } else {
    links.push(`<a href="login.html">로그인/회원가입</a>`);
  }

  navEl.innerHTML = `
    <div class="nav-bar">
      <a class="nav-brand" href="index.html">굿즈샵</a>
      <nav class="nav-links">${links.join("")}</nav>
    </div>
  `;

  const logoutBtn = document.getElementById("nav-logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", signOut);
  }
}

document.addEventListener("DOMContentLoaded", renderNav);
