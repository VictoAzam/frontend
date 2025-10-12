type Props = { children?: React.ReactNode };

export function LoginBackground({ children }: Props) {
  return (
    <div className="relative min-h-screen bg-surface overflow-hidden">
      <div className="hidden md:block absolute left-0 top-0 h-full w-[62%] bg-background rounded-r-[200px]" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
