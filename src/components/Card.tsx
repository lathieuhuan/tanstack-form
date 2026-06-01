import type { HTMLAttributes } from "react";
import { cn } from "@/utils/style";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card(props: CardProps) {
  return <div {...props} className={cn("pt-3 bg-white rounded-lg shadow-sm", props.className)} />;
}

type CardHeaderProps = HTMLAttributes<HTMLDivElement>;

export function CardHeader(props: CardHeaderProps) {
  return <div {...props} className={cn("px-4", props.className)} />;
}

export function CardTitle(props: HTMLAttributes<HTMLDivElement>) {
  return <p {...props} className={cn("text-xl font-bold", props.className)} />;
}

type CardContentProps = HTMLAttributes<HTMLDivElement>;

export function CardContent(props: CardContentProps) {
  return <div {...props} className={cn("p-4", props.className)} />;
}

type CardFooterProps = HTMLAttributes<HTMLDivElement>;

export function CardFooter(props: CardFooterProps) {
  return <div {...props} className={cn("p-4", props.className)} />;
}
