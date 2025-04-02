import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-[pulse_2s_ease-in-out_infinite] rounded-md bg-muted opacity-50", className)}
      {...props}
    />
  )
}

export { Skeleton }
