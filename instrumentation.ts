export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  try {
    const { ensureDatabase } = await import("./db/bootstrap");
    await ensureDatabase();
  } catch (error) {
    // لا نوقف الخادم: ستُعاد المحاولة تلقائياً عند أول طلب.
    console.error("[bootstrap] تعذرت تهيئة قاعدة البيانات عند الإقلاع:", error);
  }
}
