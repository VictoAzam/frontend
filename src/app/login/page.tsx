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
import { FcGoogle } from "react-icons/fc"; // colorido

export default function Home() {
  return (
    <LoginBackground>
      <LoginHeader>
        <div id="logo">
          <img src="/images/logo.png" className="w-18" />
        </div>
        <div>
          <div className="text-4xl font-medium">Comeat</div>
          <div className="text-xs font-semibold">Seu app de feiras</div>
        </div>
      </LoginHeader>
      <div
        id="CardLogin"
        className="min-h-[60dvh] w-3/4 flex items-center justify-end "
      >
        <div className="flex flex-col items-center md:flex-row md:justify-between">
          <div className="w-full md:w-1/2 flex justify-center">
            <img src="/images/landing.png" className="w-3/4 max-w-[480px]" />
          </div>
          <Card className="w-[401px]">
            <CardHeader>
              <CardTitle>Faça o login e mate a sua fome agora!</CardTitle>
              <CardSubtitle>Como deseja continuar?</CardSubtitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <LoginButton>
                <FcGoogle className="w-5 h-5" />
                Login com o Google
              </LoginButton>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <LoginButton>Entrar</LoginButton>
              <div>
                <p>
                  Não tem uma conta?{" "}
                  <Link
                    href=""
                    className="text-[var(--primary)] font-medium hover:underline"
                  >
                    Cadastra-se
                  </Link>
                </p>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </LoginBackground>
  );
}
