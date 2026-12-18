const SUPABASE_URL = "https://jfbiojaytrnbvmmvfxae.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_yM0ukxFXL1ZurwG7Rz4gQyA_b2sBw1g3";
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function checkDirector() {
  const { data: { user } } = await supabaseClient.auth.getUser();
  if (!user) { window.location.href = "index.html"; return null; }
  if (user.email !== "markazabubakarsiddiq@gmail.com") {
    alert("Ba ka da izinin shiga. Director kadai.");
    await supabaseClient.auth.signOut();
    window.location.href = "index.html";
    return null;
  }
  return user;
}
