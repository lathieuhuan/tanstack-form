import * as React from "react";

import { cn } from "@/utils/style";

function Timeline({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="timeline" className={cn("relative flex flex-col", className)} {...props} />
  );
}

export interface TimelineItemProps extends React.ComponentProps<"div"> {
  dot?: React.ReactNode;
}

function TimelineItem({ className, dot = <TimelineDot />, ...props }: TimelineItemProps) {
  return (
    <div
      data-slot="timeline-item"
      className={cn("group/timeline-item relative grid grid-cols-[24px_1fr] gap-x-3", className)}
      {...props}
    >
      <div className="relative flex flex-col items-center gap-2">
        <TimelineLine className="h-3.5" />
        {dot}
        <TimelineLine className="grow" />
      </div>
      <div className="flex min-w-0 flex-col pb-6 group-last/timeline-item:pb-0">
        {props.children}
      </div>
    </div>
  );
}

function TimelineDot({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-dot"
      className={cn(
        "relative z-10 size-3 shrink-0 rounded-full bg-primary ring-2 ring-background",
        className,
      )}
      {...props}
    />
  );
}

function TimelineLine({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-line"
      className={cn("w-px bg-border group-last/timeline-item:hidden", className)}
      {...props}
    />
  );
}

function TimelineEvent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-event"
      className={cn(
        "[--event-spacing:--spacing(3)]",
        "flex flex-col gap-(--event-spacing) overflow-hidden rounded-md bg-card py-(--event-spacing)",
        "text-sm text-card-foreground shadow-xs ring-1 ring-foreground/10",
        "has-[>img:first-child]:pt-0 *:[img:first-child]:rounded-t-lg *:[img:last-child]:rounded-b-lg",
        className,
      )}
      {...props}
    />
  );
}

function EventHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="event-header"
      className={cn(
        "group/event-header @container/event-header grid auto-rows-min items-start gap-1 rounded-t-lg",
        "px-(--event-spacing) [.border-b]:pb-(--event-spacing)",
        "has-data-[slot=event-action]:grid-cols-[1fr_auto] has-data-[slot=event-description]:grid-rows-[auto_auto]",
        className,
      )}
      {...props}
    />
  );
}

function EventTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="event-title"
      className={cn("font-heading text-base leading-normal font-medium", className)}
      {...props}
    />
  );
}

function EventDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="event-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function EventAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="event-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

function EventContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="event-content" className={cn("px-(--event-spacing)", className)} {...props} />
  );
}

function EventFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="event-footer"
      className={cn(
        "flex items-center rounded-b-lg px-(--event-spacing) [.border-t]:pt-(--event-spacing)",
        className,
      )}
      {...props}
    />
  );
}

export {
  Timeline,
  TimelineItem,
  TimelineDot,
  TimelineLine,
  TimelineEvent,
  EventHeader,
  EventTitle,
  EventDescription,
  EventAction,
  EventContent,
  EventFooter,
};
