// login.html 전용: 탭 전환 + 로그인/회원가입 폼 제출 처리

document.addEventListener("DOMContentLoaded", async () => {
  // 이미 로그인되어 있으면 상품목록으로 이동
  const user = await getCurrentUser();
  if (user) {
    window.location.href = "index.html";
    return;
  }

  const tabLoginBtn = document.getElementById("tab-login-btn");
  const tabSignupBtn = document.getElementById("tab-signup-btn");
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  tabLoginBtn.addEventListener("click", () => {
    tabLoginBtn.classList.add("active");
    tabSignupBtn.classList.remove("active");
    loginForm.style.display = "block";
    signupForm.style.display = "none";
  });

  tabSignupBtn.addEventListener("click", () => {
    tabSignupBtn.classList.add("active");
    tabLoginBtn.classList.remove("active");
    signupForm.style.display = "block";
    loginForm.style.display = "none";
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    const messageEl = document.getElementById("login-message");
    messageEl.textContent = "";

    const { error } = await signIn(email, password);
    if (error) {
      messageEl.textContent = "로그인 실패: " + error.message;
      return;
    }
    window.location.href = "index.html";
  });

  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const messageEl = document.getElementById("signup-message");
    messageEl.textContent = "";

    const { error } = await signUp(email, password);
    if (error) {
      messageEl.textContent = "회원가입 실패: " + error.message;
      return;
    }
    window.location.href = "index.html";
  });
});
