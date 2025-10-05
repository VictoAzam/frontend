type Props = { children?: React.ReactNode };

export function LoginBackground({ children }: Props) {
  return (
    <div className="relative min-h-screen bg-white">
      <div className="absolute left-0 top-0 h-full w-2/3 bg-[var(--background)] rounded-r-[400px]" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
