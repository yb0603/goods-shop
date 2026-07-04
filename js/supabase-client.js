// supabase-js CDN 스크립트가 만든 전역 supabase.createClient를 사용해
// 페이지 전체에서 공유할 클라이언트 인스턴스 하나를 만든다.
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
