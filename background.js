console.log("Windows Timezone Fix extension loaded");

// Call the experiment API to apply the patch
(async () => {
  try {
    console.log("[TimezoneFix] Calling experiment API to apply patch...");
    const result = await messenger.TimezoneFix.applyPatch();
    if (result.success) {
      console.log("[TimezoneFix] Patch applied successfully from background script!");
    } else {
      console.error("[TimezoneFix] Patch failed:", result.error);
    }
  } catch (e) {
    console.error("[TimezoneFix] Failed to call experiment API:", e);
    console.error("[TimezoneFix] Make sure extensions.experiments.enabled is set to true in Config Editor");
  }
})();
