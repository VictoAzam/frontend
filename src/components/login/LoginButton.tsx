type Props = {
  children?: React.ReactNode;
};

export function LoginButton({ children }: Props) {
  return (
    <button
      className="
        flex items-center justify-center gap-2
        h-9 w-3/4
        rounded-md border border-[var(--primary)]
        text-[var(--primary)] bg-[var(--surface)]
        font-medium text-sm
        transition-all
        hover:bg-[var(--primary)] hover:text-[var(--surface)]
        focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2
      "
    >
      {children}
    </button>
  );
}
