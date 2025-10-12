import { LoginBackground } from "@/components/login/LoginBackground";
import { LoginButton } from "@/components/login/LoginButton";
import { LoginHeader } from "@/components/login/LoginHeader";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardSubtitle,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";

export default function Home() {
  return (
    <LoginBackground>
      <LoginHeader className="hidden md:flex px-8 pt-6">
        <div className="flex items-start gap-3">
          <img src="/images/logo.png" alt="Comeat" className="h-16 w-auto" />
          <div className="flex flex-col justify-start">
            <div className="text-4xl font-medium">Comeat</div>
            <div className="text-xs font-normal ml-0.5">Seu app de feiras</div>
          </div>
        </div>
      </LoginHeader>

      <section className="md:hidden bg-background rounded-b-[64px] px-4 pt-6 pb-4">
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Comeat" className="h-10 w-auto" />
            <div className="text-center">
              <div className="text-xl font-medium leading-none">Comeat</div>
              <div className="text-[10px] font-semibold ml-2">
                Seu app de feiras
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="/images/landing.png"
              alt="Ilustração Comeat"
              className="w-[82%] max-w-[300px] h-auto"
            />
          </div>
        </div>
      </section>

      <div className="w-full px-4 md:px-12 py-12 md:py-11 flex flex-col md:flex-row items-center justify-center">
        <div className="mx-auto w-full max-w-6xl flex flex-col items-center md:flex-row md:justify-between md:gap-10">
          <div className="hidden md:flex justify-start flex-1 pl-8">
            <img
              src="/images/landing.png"
              alt="Ilustração Comeat"
              className="w-[85%] max-w-[540px] h-auto"
            />
          </div>

          <div className="flex justify-start flex-1 -mt-6 md:mt-0">
            <Card
              className="
                w-full max-w-md lg:w-[401px]
                /* remove borda/sombra no mobile, mantém no desktop */
                border-0 shadow-none rounded-2xl
                md:border md:shadow-sm md:rounded-xl
              "
            >
              <CardHeader className="text-center">
                <CardTitle className="text-2xl md:text-3xl">
                  Falta pouco para matar sua fome!
                </CardTitle>
                <CardSubtitle className="text-sm md:text-base">
                  Como deseja continuar?
                </CardSubtitle>
              </CardHeader>

              <CardContent className="flex justify-center">
                <LoginButton>
                  <FcGoogle className="h-5 w-5" />
                  Login com o Google
                </LoginButton>
              </CardContent>

              <CardFooter className="flex flex-col items-center gap-3">
                <LoginButton>Entrar</LoginButton>

                <div className="w-full h-px bg-[var(--border)] my-3" />

                <p className="text-sm text-center">
                  Não tem uma conta?{" "}
                  <Link
                    href=""
                    className="text-[var(--primary)] font-medium hover:underline"
                  >
                    Cadastre-se
                  </Link>
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </LoginBackground>
  );
}
