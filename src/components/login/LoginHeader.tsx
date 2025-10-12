import { cn } from "@/lib/utils";

type Props = { children?: React.ReactNode; className?: string };

export function LoginHeader({ children, className }: Props) {
  return (
    <header
      className={cn(
        "w-full flex items-center justify-start px-4 py-4",
        className
      )}
    >
      {children}
    </header>
  );
}
