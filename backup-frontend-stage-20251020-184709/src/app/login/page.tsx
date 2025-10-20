"use client";
import React, { useState, useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";

const loginSchema = z.object({
  email: z.string()
    .min(1, "Por favor, insira um e-mail válido.")
    .email("Formato de e-mail inválido."),
  password: z.string()
    .min(1, "A senha é obrigatória.")
    .min(6, "A senha deve ter pelo menos 6 caracteres."),
});

type LoginData = z.infer<typeof loginSchema>;

export default function Login() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const userAgent = typeof window.navigator === "undefined" ? "" : navigator.userAgent;
    const isMobileDevice = /iPhone|iPad|iPod|Android/i.test(userAgent);
    setIsMobile(isMobileDevice);
  }, []);

  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLogin = async (data: LoginData) => {
    if (isSubmitting) return;
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 1200));
    if (data.email === "usuario@teste.com" && data.password === "123456") {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
    }
  };

  if (isMobile) {
    return (
      <div className="min-h-screen w-full bg-[#f5f5dc] flex flex-col pb-4">
        <div className="relative w-full h-44 bg-[#e7e6c8] rounded-b-[70px] flex flex-col items-center justify-end">
          <div className="flex flex-col items-center pt-6">
            <img src="/logos/Frame-logo.svg" alt="Logo Comeat" />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-xs mx-4">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="mb-6">
                <h1 className="text-xl font-semibold text-center text-gray-900">Login</h1>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit(handleLogin)} noValidate>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail
                  </label>
                  <Input
                    type="email"
                    placeholder="Digite seu e-mail"
                    autoComplete="email"
                    {...register("email")}
                    className={`w-full h-12 px-3 text-sm border-2 rounded-lg transition-all ${
                      errors.email 
                        ? "border-red-400 focus:border-red-500" 
                        : "border-gray-200 focus:border-[#74a747]"
                    } focus:ring-0 focus:outline-none`}
                    aria-invalid={!!errors.email}
                    autoFocus
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Senha
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      autoComplete="current-password"
                      {...register("password")}
                      className={`w-full h-12 px-3 pr-12 text-sm border-2 rounded-lg transition-all ${
                        errors.password 
                          ? "border-red-400 focus:border-red-500" 
                          : "border-gray-200 focus:border-[#74a747]"
                      } focus:ring-0 focus:outline-none`}
                      aria-invalid={!!errors.password}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                      onClick={() => setShowPassword(v => !v)}
                      tabIndex={-1}
                      title="Mostrar senha"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {showPassword ? (
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        ) : (
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24 M1 1l22 22"/>
                        )}
                      </svg>
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1 flex-wrap gap-2">
                  <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 accent-[#74a747] rounded" />
                    <span>Lembrar</span>
                  </label>
                  <Link href="#" className="text-xs text-[#74a747] hover:text-[#629639] font-medium hover:underline">
                    Esqueceu a Senha?
                  </Link>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-[#74a747] hover:bg-[#629639] active:bg-[#527a31] text-white font-semibold text-sm rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={status === "loading" || !isValid || isSubmitting}
                >
                  {status === "loading" ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Entrando...</span>
                    </div>
                  ) : (
                    "Continuar"
                  )}
                </Button>
              </form>

              {status === "error" && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#dc2626" className="mt-0.5 flex-shrink-0">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  <div>
                    <p className="text-xs font-medium text-red-800">E-mail ou senha incorretos</p>
                    <p className="text-xs text-red-600 mt-1">Verifique suas credenciais e tente novamente.</p>
                  </div>
                </div>
              )}
              
              {status === "success" && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#16a34a" className="mt-0.5 flex-shrink-0">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <div>
                    <p className="text-xs font-medium text-green-800">Login efetuado!</p>
                    <p className="text-xs text-green-600 mt-1">Redirecionando...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f5dc] relative overflow-hidden">
      <div className="absolute top-6 left-6 z-20">
        <img src="/logos/Frame-logo.svg" alt="Logo Comeat" />
      </div>

      <div className="hidden lg:block absolute left-0 top-0 w-[50%] xl:w-[55%] h-full">
        <div 
          className="w-full h-full bg-[#E4E3C7] relative overflow-hidden rounded-r-full"
        >
          {/* Personagens responsivos */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-end gap-4 xl:gap-8 scale-75 xl:scale-100">
              <img 
                src="/img/padrao-cadeira-de-roda.png" 
                alt="" 
                className="h-80 xl:h-160 object-contain"
              />
              <img 
                src="/img/personagem-feira.png" 
                alt="" 
                className="h-56 xl:h-72 object-contain"
              />
            </div>
          </div>
          
          {/* Elementos decorativos responsivos */}
          <div className="absolute top-16 xl:top-20 right-16 xl:right-20 w-3 xl:w-4 h-5 xl:h-6 bg-white/20 rounded-full rotate-45"></div>
          <div className="absolute top-32 xl:top-40 left-12 xl:left-16 w-2 xl:w-3 h-4 xl:h-5 bg-white/15 rounded-full rotate-12"></div>
          <div className="absolute bottom-24 xl:bottom-32 right-8 xl:right-12 w-3 xl:w-4 h-5 xl:h-7 bg-white/20 rounded-full -rotate-30"></div>
          <div className="absolute top-24 xl:top-32 left-1/3 w-2 xl:w-3 h-4 xl:h-5 bg-white/10 rounded-full rotate-60"></div>
        </div>
      </div>

      <div className="w-full max-w-xs sm:max-w-sm mx-4 lg:ml-auto lg:mr-8 xl:mr-16 my-8 z-20">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-8 border border-gray-100">
          {/* Header responsivo */}
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <button className="text-gray-400 hover:text-gray-600 transition-colors p-1" title="Voltar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-6 sm:h-6">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
            <h1 className="text-lg sm:text-xl font-semibold text-gray-900">Login</h1>
            <div className="w-5 sm:w-6"></div>
          </div>

          <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit(handleLogin)} noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">
                E-mail
              </label>
              <Input
                type="email"
                placeholder="Digite seu e-mail"
                autoComplete="email"
                {...register("email")}
                className={`w-full h-12 sm:h-14 px-3 sm:px-4 text-sm sm:text-base border-2 rounded-lg sm:rounded-xl transition-all ${
                  errors.email 
                    ? "border-red-400 focus:border-red-500" 
                    : "border-gray-200 focus:border-[#74a747]"
                } focus:ring-0 focus:outline-none`}
                aria-invalid={!!errors.email}
                autoFocus
              />
              {errors.email && (
                <p className="text-xs sm:text-sm text-red-500 mt-1 sm:mt-2">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">
                Senha
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Digite sua senha"
                  autoComplete="current-password"
                  {...register("password")}
                  className={`w-full h-12 sm:h-14 px-3 sm:px-4 pr-12 sm:pr-14 text-sm sm:text-base border-2 rounded-lg sm:rounded-xl transition-all ${
                    errors.password 
                      ? "border-red-400 focus:border-red-500" 
                      : "border-gray-200 focus:border-[#74a747]"
                  } focus:ring-0 focus:outline-none`}
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                  onClick={() => setShowPassword(v => !v)}
                  tabIndex={-1}
                  title="Mostrar senha"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-5 sm:h-5">
                    {showPassword ? (
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    ) : (
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24 M1 1l22 22"/>
                    )}
                  </svg>
                </button>
              </div>
              {errors.password && (
                <p className="text-xs sm:text-sm text-red-500 mt-1 sm:mt-2">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between pt-1 sm:pt-2 flex-wrap gap-2">
              <label className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 sm:w-5 sm:h-5 accent-[#74a747] rounded" />
                <span>Lembrar</span>
              </label>
              <Link href="#" className="text-xs sm:text-sm text-[#74a747] hover:text-[#629639] font-medium hover:underline">
                Esqueceu a Senha?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full h-12 sm:h-14 bg-[#74a747] hover:bg-[#629639] active:bg-[#527a31] text-white font-semibold text-sm sm:text-base rounded-lg sm:rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl mt-6 sm:mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={status === "loading" || !isValid || isSubmitting}
            >
              {status === "loading" ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Entrando...</span>
                </div>
              ) : (
                "Continuar"
              )}
            </Button>
          </form>

          {status === "error" && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg sm:rounded-xl flex items-start gap-2 sm:gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#dc2626" className="mt-0.5 flex-shrink-0 sm:w-5 sm:h-5">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              <div>
                <p className="text-xs sm:text-sm font-medium text-red-800">E-mail ou senha incorretos</p>
                <p className="text-xs text-red-600 mt-1">Verifique suas credenciais e tente novamente.</p>
              </div>
            </div>
          )}
          
          {status === "success" && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg sm:rounded-xl flex items-start gap-2 sm:gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#16a34a" className="mt-0.5 flex-shrink-0 sm:w-5 sm:h-5">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <div>
                <p className="text-xs sm:text-sm font-medium text-green-800">Login efetuado!</p>
                <p className="text-xs text-green-600 mt-1">Redirecionando...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

