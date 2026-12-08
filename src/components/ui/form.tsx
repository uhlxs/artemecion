"use client";

import type { ControllerProps, FieldPath, FieldValues } from "react-hook-form";
import * as React from "react";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field";
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
} from "react-hook-form";

import type { WithClassName } from "@/lib/utils";
import { cn } from "@/lib/utils";

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue | null>(
  null,
);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });
  const fieldState = getFieldState(fieldContext.name, formState);

  return {
    name: fieldContext.name,
    ...fieldState,
  };
};

// The ui-sdk Field ties its label, description and error to the control
// inside it, so FormItem is the Field and react-hook-form drives `invalid`.
function FormItem({ className, ...props }: WithClassName<typeof Field>) {
  const { name, error } = useFormField();

  return (
    <Field
      name={name}
      invalid={!!error}
      className={cn("grid gap-2", className)}
      {...props}
    />
  );
}

function FormLabel({ className, ...props }: WithClassName<typeof FieldLabel>) {
  return (
    <FieldLabel
      className={cn(
        "data-invalid:text-destructive flex items-center gap-2 text-sm leading-none font-medium select-none data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function FormControl({ children }: { children: React.ReactNode }) {
  return children;
}

function FormDescription({
  className,
  ...props
}: WithClassName<typeof FieldDescription>) {
  return (
    <FieldDescription
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

function FormMessage({
  className,
  children,
  ...props
}: WithClassName<typeof FieldError>) {
  const { error } = useFormField();
  const body = error ? String(error.message ?? "") : children;

  if (!body) {
    return null;
  }

  return (
    <FieldError
      match
      className={cn("text-destructive text-sm", className)}
      {...props}
    >
      {body}
    </FieldError>
  );
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};
