import {
  Select as SelectPrimitive,
  type SelectRootChangeEventDetails,
} from "@base-ui/react/select";
import type { ClassValue } from "clsx";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon, XIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cn } from "@/utils/style";
import type { AriaAttributes, MouseEvent } from "react";

const SelectRoot = SelectPrimitive.Root;

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  );
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  );
}

const loadingIcon = (
  <svg
    data-slot="select-trigger-suffix"
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 24 24"
    height="16px"
    width="16px"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.364 5.63604L16.9497 7.05025C15.683 5.7835 13.933 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12H21C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.4853 3 16.7353 4.00736 18.364 5.63604Z">
      <animateTransform
        attributeName="transform"
        attributeType="XML"
        type="rotate"
        dur="1s"
        from="0 12 12"
        to="360 12 12"
        repeatCount="indefinite"
      />
    </path>
  </svg>
);

type SelectTriggerProps = SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default";
  isLoading?: boolean;
};

function SelectTrigger({
  className,
  size = "default",
  children,
  isLoading,
  ...props
}: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "w-fit px-3 py-2 flex items-center justify-between gap-2 rounded-md border-border border bg-transparent shadow-xs transition-[color,box-shadow]",
        "outline-none text-sm whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50",
        "focus:ring-1 focus:ring-primary aria-invalid:border-destructive aria-invalid:focus:ring-destructive",
        "data-[size=default]:h-9 data-[size=sm]:h-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "*:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2",
        "data-placeholder:*:data-[slot=select-value]:text-muted/60",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          isLoading ? (
            loadingIcon
          ) : (
            <ChevronDownIcon
              data-slot="select-trigger-suffix"
              className="pointer-events-none size-4 text-muted-foreground"
            />
          )
        }
      />
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(
            "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-sm bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className,
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:bg-gray-200/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  );
}

type SelectValue = string | number;

type ValueType<T, M extends boolean | undefined> = M extends true ? T[] : T;

type SelectValueType<
  T,
  M extends boolean | undefined,
  C extends boolean | undefined,
> = C extends true ? ValueType<T, M> | undefined : ValueType<T, M>;

export type SelectOption<T extends SelectValue> = {
  label: string;
  value: T;
  disabled?: boolean;
};

type SelectChangeEventDetails =
  | SelectRootChangeEventDetails
  | {
      reason: "input-clear";
      event: MouseEvent<HTMLButtonElement>;
    };

export type SelectProps<
  T extends SelectValue,
  M extends boolean | undefined = false,
  C extends boolean | undefined = false,
> = Omit<SelectPrimitive.Root.Props<T, M>, "children" | "onValueChange"> &
  AriaAttributes & {
    classNames?: {
      trigger?: ClassValue;
    };
    options?: SelectOption<T>[];
    isLoading?: boolean;
    allowClear?: C;
    onChange?: (value: SelectValueType<T, M, C>, eventDetails: SelectChangeEventDetails) => void;
  };

function Select<
  T extends SelectValue,
  M extends boolean | undefined = false,
  C extends boolean | undefined = true,
>({
  classNames,
  options,
  allowClear = true,
  id,
  "aria-invalid": ariaInvalid,
  isLoading,
  multiple,
  value,
  onChange,
  ...rest
}: SelectProps<T, M, C>) {
  const { t } = useTranslation("common");

  const clearable = allowClear && Boolean(value);
  const noOption = !options || options.length === 0;

  const handleChange: SelectPrimitive.Root.Props<T, M>["onValueChange"] = (value, event) => {
    onChange?.(value!, event);
  };

  const handleClear = (event: MouseEvent<HTMLButtonElement>) => {
    onChange?.(undefined as SelectValueType<T, M, C>, {
      reason: "input-clear",
      event,
    });
  };

  return (
    <SelectRoot
      {...rest}
      value={value ?? null}
      multiple={multiple}
      items={options}
      onValueChange={handleChange}
    >
      <div
        data-slot="select"
        className={cn(
          "relative *:data-[slot=select-clear-button]:hidden hover:*:data-[slot=select-clear-button]:block",
          clearable && "hover:**:data-[slot='select-trigger-suffix']:hidden",
        )}
      >
        <SelectTrigger id={id} className="w-full" aria-invalid={ariaInvalid} isLoading={isLoading}>
          <SelectValue placeholder="Select" />
        </SelectTrigger>

        {clearable && (
          <button
            data-slot="select-clear-button"
            className="absolute right-3 top-1/2 -translate-y-1/2"
            onClick={handleClear}
          >
            <XIcon className="size-4 opacity-50" />
          </button>
        )}
      </div>

      <SelectContent alignItemWithTrigger={false} className="max-h-64">
        {options?.map((option) => (
          <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </SelectItem>
        ))}
        {noOption && <div className="p-2 text-muted-foreground text-sm">{t("NO_DATA")}</div>}
      </SelectContent>
    </SelectRoot>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectRoot,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};

declare module "@base-ui/react/select" {
  interface ReasonToEventMap {
    "aria-invalid"?: AriaAttributes["aria-invalid"];
  }
}
