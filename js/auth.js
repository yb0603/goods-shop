// 회원가입/로그인/로그아웃/현재 사용자 조회를 한 곳에 모아둔 공용 함수.

async function signUp(email, password) {
  return supabaseClient.auth.signUp({ email, password });
}

async function signIn(email, password) {
  return supabaseClient.auth.signInWithPassword({ email, password });
}

async function signOut() {
  await supabaseClient.auth.signOut();
  window.location.href = "index.html";
}

async function getCurrentUser() {
  const { data } = await supabaseClient.auth.getUser();
  return data.user ?? null;
}

function isAdmin(user) {
  return !!user && user.email === ADMIN_EMAIL;
}
