import { Cross2Icon } from "@radix-ui/react-icons";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ui-sdk/react/drawer";

import type { WithClassName } from "@/lib/utils";
import { cn } from "@/lib/utils";

function Sheet({
  side = "right",
  ...props
}: React.ComponentProps<typeof Drawer>) {
  return <Drawer side={side} {...props} />;
}

const SheetTrigger = DrawerTrigger;

const SheetClose = DrawerClose;

function SheetContent({
  className,
  children,
  ...props
}: WithClassName<typeof DrawerContent>) {
  return (
    <>
      <DrawerBackdrop className="fixed inset-0 z-50 bg-black/50" />
      <DrawerContent
        className={cn(
          "bg-background group/sheet relative flex flex-col gap-4 p-6 shadow-lg",
          "data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:sm:max-w-sm",
          "data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:sm:max-w-sm",
          "data-[side=top]:h-auto data-[side=top]:border-b",
          "data-[side=bottom]:h-auto data-[side=bottom]:border-t",
          className,
        )}
        {...props}
      >
        {(state) => (
          <>
            {typeof children === "function" ? children(state) : children}
            <DrawerClose className="ring-offset-background focus-visible:ring-ring absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:pointer-events-none">
              <Cross2Icon className="size-4" />
              <span className="sr-only">Close</span>
            </DrawerClose>
          </>
        )}
      </DrawerContent>
    </>
  );
}

function SheetTitle({
  className,
  ...props
}: WithClassName<typeof DrawerTitle>) {
  return (
    <DrawerTitle
      className={cn("text-foreground font-semibold", className)}
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: WithClassName<typeof DrawerDescription>) {
  return (
    <DrawerDescription
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
};
