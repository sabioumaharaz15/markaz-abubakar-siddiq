const SUPABASE_URL = "https://jfbiojaytrnbvmmufxae.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_yM0ukxFXLlZurLHSrJaizg_LQYXX7Q9";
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
