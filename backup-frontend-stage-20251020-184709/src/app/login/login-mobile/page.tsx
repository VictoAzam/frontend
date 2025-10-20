"use client";
import React, { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const esquemaLogin = z.object({
  email: z.string()
    .min(1, "E-mail é obrigatório")
    .email("E-mail inválido"),
  password: z.string()
    .min(1, "Senha é obrigatória")
    .min(6, "Mínimo de 6 caracteres"),
});

type DadosLogin = z.infer<typeof esquemaLogin>;

export default function PaginaLogin() {
  const [estado, setEstado] = useState<"parado" | "carregando" | "erro" | "ok">("parado");
  const [verSenha, setVerSenha] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm<DadosLogin>({
    resolver: zodResolver(esquemaLogin),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const aoEnviar = async (dados: DadosLogin) => {
    if (isSubmitting) return;
    setEstado("carregando");
    await new Promise(resolve => setTimeout(resolve, 1200));
    if (dados.email === "usuario@teste.com" && dados.password === "123456") {
      setEstado("ok");
      reset();
    } else {
      setEstado("erro");
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f6f4] flex flex-col pb-4">
      <div className="relative w-full h-44 bg-[#e7e6c8] rounded-b-[72px] flex flex-col items-center justify-end">
        <div className="flex flex-col items-center pb-3">
          <img
            src="/logos/Frame-logo.svg"
            alt="Comeat"
            className="h-18 mb-10"
          />
        </div>
      </div>
      <div className="px-4 flex-1 flex flex-col justify-start">
        <form 
          className="flex flex-col gap-4 pt-3"
          onSubmit={handleSubmit(aoEnviar)}
          noValidate
        >
          <h1 className="text-center text-xl font-medium mb-1 mt-2 text-[#353834]">Login</h1>
          <div>
            <label htmlFor="email" className="block text-[15px] font-medium text-[#353834] mb-1">
              E-mail
            </label>
            <Input
              id="email"
              type="email"
              placeholder="Informe o seu e-mail"
              autoComplete="email"
              {...register("email")}
              className={`rounded-md border ${errors.email ? "border-red-400" : "border-[#e3e3e3]"} focus:border-[#74a747] focus:ring-0 text-[15px] h-10 bg-white`}
              aria-invalid={!!errors.email}
              autoFocus
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="senha" className="block text-[15px] font-medium text-[#353834] mb-1">
              Senha
            </label>
            <div className="relative">
              <Input
                id="senha"
                type={verSenha ? "text" : "password"}
                placeholder="Mínimo de 6 caracteres"
                autoComplete="current-password"
                {...register("password")}
                className={`rounded-md border pr-10 ${errors.password ? "border-red-400" : "border-[#e3e3e3]"} focus:border-[#74a747] focus:ring-0 text-[15px] h-10 bg-white`}
                aria-invalid={!!errors.password}
              />
              <button
                type="button"
                aria-label={verSenha ? "Ocultar senha" : "Mostrar senha"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-600"
                onClick={() => setVerSenha(v => !v)}
                tabIndex={-1}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" stroke="none" fill="none"/>
                  {verSenha ? (
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  ) : (
                    <>
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </>
                  )}
                </svg>
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>
            )}
          </div>
          <div className="flex items-center justify-between mt-1">
            <label className="flex items-center text-xs text-zinc-600">
              <input type="checkbox" className="accent-[#74a747] rounded mr-2" />
              Lembrar
            </label>
            <Link href="#" className="text-xs text-[#b2b2a1] hover:underline">Esqueceu a Senha?</Link>
          </div>
          <Button
            type="submit"
            className="w-full h-11 bg-[#74a747] hover:bg-[#629639] text-white text-base rounded-md font-semibold mt-2 transition"
            disabled={estado === "carregando" || !isValid || isSubmitting}
          >
            {estado === "carregando" ? "Entrando..." : "Continuar"}
          </Button>
        </form>
        {estado === "erro" && (
          <div className="mt-6">
            <div className="flex items-center justify-center gap-2 bg-[#e66868] text-white rounded-lg py-3">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="9" r="8" />
                <line x1="9" y1="6" x2="9" y2="10" />
                <circle cx="9" cy="13" r="1" />
              </svg>
              <span className="text-sm font-medium">
                E-mail ou senha incorretos
              </span>
            </div>
          </div>
        )}
        {estado === "ok" && (
          <div className="mt-6">
            <div className="flex items-center justify-center gap-2 bg-[#c0e7ca] text-[#236639] rounded-lg py-3">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="9" r="8" />
                <polyline points="6 10 9 13 13 7" />
              </svg>
              <span className="text-sm font-medium">
                Login efetuado! Redirecionando...
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
