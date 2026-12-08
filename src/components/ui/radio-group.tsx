import {
  Radio,
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator,
} from "@ui-sdk/react/radio";

import type { WithClassName } from "@/lib/utils";
import { cn } from "@/lib/utils";

function RadioGroup({
  className,
  ...props
}: WithClassName<typeof RadioGroupPrimitive>) {
  return (
    <RadioGroupPrimitive className={cn("grid gap-3", className)} {...props} />
  );
}

function RadioGroupItem({ className, ...props }: WithClassName<typeof Radio>) {
  return (
    <Radio
      className={cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 relative flex aspect-square size-4 shrink-0 items-center justify-center rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioIndicator className="bg-primary size-2 rounded-full" />
    </Radio>
  );
}

export { RadioGroup, RadioGroupItem };
