type Props = { children?: React.ReactNode };

export function LoginHeader({ children }: Props) {
  return (
    <header className="w-full flex items-center justify-start p-10 gap-2">
      {children}
    </header>
  );
}
