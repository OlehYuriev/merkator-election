import { toast } from "sonner";

type NotifyType = "success" | "error" | "info" | "warning";

export const notify: Record<NotifyType, (msg: string) => void> = {
  success: (msg) => toast.success(msg),
  error: (msg) => toast.error(msg),
  info: (msg) => toast(msg),
  warning: (msg) => toast.warning(msg),
};
