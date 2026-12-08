import { ChevronLeftIcon, ChevronRightIcon } from "@radix-ui/react-icons";
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  Calendar as CalendarPrimitive,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar";

import type { WithClassName } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navButton = cn(
  buttonVariants({ variant: "outline" }),
  "absolute size-7 bg-transparent p-0 opacity-50 hover:opacity-100",
);

function Calendar({
  className,
  showOutsideDays = true,
  ...props
}: Omit<WithClassName<typeof CalendarPrimitive>, "children">) {
  return (
    <CalendarPrimitive
      showOutsideDays={showOutsideDays}
      weekdayFormat="two-letter"
      className={cn("p-3", className)}
      {...props}
    >
      <div className="relative flex h-7 items-center justify-center">
        <CalendarPrevious className={cn(navButton, "left-0")}>
          <ChevronLeftIcon className="size-4" />
        </CalendarPrevious>
        <CalendarHeading className="text-sm font-medium" />
        <CalendarNext className={cn(navButton, "right-0")}>
          <ChevronRightIcon className="size-4" />
        </CalendarNext>
      </div>
      <CalendarGrid className="mt-4 border-collapse">
        <CalendarWeekdays>
          {(index) => (
            <CalendarWeekday
              index={index}
              className="text-muted-foreground w-8 pb-2 text-[0.8rem] font-normal"
            />
          )}
        </CalendarWeekdays>
        <CalendarWeeks>
          {(cell) => (
            <CalendarDay
              value={cell.date}
              className={cn(
                "size-8 cursor-default rounded-md p-0 text-center text-sm outline-none select-none",
                "hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                "data-today:not-data-selected:bg-accent data-today:not-data-selected:text-accent-foreground",
                "data-selected:bg-primary data-selected:text-primary-foreground data-selected:hover:bg-primary data-selected:hover:text-primary-foreground",
                "data-outside:text-muted-foreground data-outside:opacity-50",
                "data-disabled:text-muted-foreground data-disabled:pointer-events-none data-disabled:opacity-50",
              )}
            />
          )}
        </CalendarWeeks>
      </CalendarGrid>
    </CalendarPrimitive>
  );
}

export { Calendar };
