"use client";

import { CheckCircledIcon, CrossCircledIcon } from "@radix-ui/react-icons";
import {
  Toast,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/react/toast";

const icons = {
  success: <CheckCircledIcon className="size-4" />,
  error: <CrossCircledIcon className="size-4" />,
} as const;

function Toaster() {
  return (
    <ToastRegion
      side="bottom"
      align="end"
      aria-label="Notifications"
      className="toaster"
    >
      {(toast) => (
        <Toast className="bg-popover text-popover-foreground flex items-start gap-1.5 rounded-lg border p-4 text-[13px] shadow-lg">
          {toast.type && toast.type in icons ? (
            <span className="mt-px shrink-0">
              {icons[toast.type as keyof typeof icons]}
            </span>
          ) : null}
          <div className="flex flex-col gap-0.5">
            <ToastTitle className="leading-normal font-medium" />
            <ToastDescription className="text-muted-foreground leading-normal" />
          </div>
        </Toast>
      )}
    </ToastRegion>
  );
}

export { Toaster };
