"use client";

import { toast } from "sonner";
import type { UI } from "@/i18n/ui";

// After a correct answer, tell signed-in players that their campus got the points.
export function showSyncToast(result: { signedIn: boolean; saved: boolean; already: boolean } | null, ui: UI) {
  if (!result || !result.signedIn) return;
  if (result.saved) toast.success(ui.common.savedToCampus);
  else if (result.already) toast(ui.common.alreadyCounted);
}
