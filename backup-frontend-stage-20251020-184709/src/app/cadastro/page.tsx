"use client";
import React, { useState, useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const validationSchema = z.object({
  email: z.string().min(1, "Por favor, insira um e-mail válido.").email("Formato de e-mail inválido."),
  nome: z.string().min(1, "O nome é obrigatório."),
  sobrenome: z.string().min(1, "O sobrenome é obrigatório."),
  dia: z.string().min(1, "O dia é obrigatório."),
  mes: z.string().min(1, "O mês é obrigatório."),
  ano: z.string().min(1, "O ano é obrigatório."),
  cpf: z.string().min(1, "O CPF é obrigatório."),
  telefone: z.string().min(1, "O telefone é obrigatório."),
  senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
});
type FormData = z.infer<typeof validationSchema>;

export default function Cadastro() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const userAgent = typeof window.navigator === "undefined" ? "" : navigator.userAgent;
    const isMobileDevice = /iPhone|iPad|iPod|Android/i.test(userAgent);
    setIsMobile(isMobileDevice);
  }, []);

  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(validationSchema),
    mode: "onChange",
  });

  const handleFormSubmit = async (data: FormData) => {
    if (isSubmitting) return;
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus("success");
    reset();
  };

  if (isMobile) {
    return (
      <div className="min-h-screen w-full bg-[#f5f5dc] flex flex-col pb-4">
        {/* Elipse topo com logo */}
        <div className="relative w-full h-44 bg-[#e7e6c8] rounded-b-[70px] flex flex-col items-center justify-end">
          <div className="flex flex-col items-center pt-6">
            <img src="/logos/Frame-logo.svg" alt="Logo Comeat" />
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <div className="w-full max-w-md mx-4 bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4">
            <h1 className="text-center text-2xl font-bold mb-2 text-[#232213]">Crie seu cadastro</h1>
            <p className="text-xs text-[#83836a] text-center mb-1">
              Os campos com <span className="text-[#74a747]">*</span> são obrigatórios.
            </p>
            <form className="flex flex-col gap-" onSubmit={handleSubmit(handleFormSubmit)}>
              <div>
                <label className="text-sm font-medium text-[#232213] mb-1 block">E-mail *</label>
                <Input type="email" placeholder="email.do.usuario@email.com" {...register("email")} className={errors.email ? "border-red-500" : ""} />
                {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#232213] mb-1 block">Nome *</label>
                  <Input type="text" placeholder="usuário" {...register("nome")} className={errors.nome ? "border-red-500" : ""} />
                  {errors.nome && <span className="text-xs text-red-500">{errors.nome.message}</span>}
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#232213] mb-1 block">Sobrenome *</label>
                  <Input type="text" {...register("sobrenome")} className={errors.sobrenome ? "border-red-500" : ""} />
                  {errors.sobrenome && <span className="text-xs text-red-500">{errors.sobrenome.message}</span>}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-[#232213] mb-1 block">Data de Nascimento *</label>
                <div className="flex gap-2">
                  <Input type="text" placeholder="DD" maxLength={2} {...register("dia")} className="w-[30%] text-center" />
                  <Input type="text" placeholder="MM" maxLength={2} {...register("mes")} className="w-[30%] text-center" />
                  <Input type="text" placeholder="YYYY" maxLength={4} {...register("ano")} className="w-[40%] text-center" />
                </div>
                {(errors.dia || errors.mes || errors.ano) && (
                  <span className="text-xs text-red-500 block mt-1">
                    {errors.dia?.message || errors.mes?.message || errors.ano?.message}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#232213] mb-1 block">CPF</label>
                  <Input type="text" placeholder="000.000.000-10" {...register("cpf")} className={errors.cpf ? "border-red-500" : ""} />
                  {errors.cpf && <span className="text-xs text-red-500">{errors.cpf.message}</span>}
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#232213] mb-1 block">Telefone *</label>
                  <Input type="tel" placeholder="+55 67 9 0102-0304" {...register("telefone")} className={errors.telefone ? "border-red-500" : ""} />
                  {errors.telefone && <span className="text-xs text-red-500">{errors.telefone.message}</span>}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-[#232213] mb-1 block">Senha *</label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Mínimo de 6 caracteres"
                    {...register("senha")}
                    className={`pr-10 ${errors.senha ? "border-red-500" : ""}`}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    tabIndex={-1}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      {showPassword ? (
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
                {errors.senha && <span className="text-xs text-red-500">{errors.senha.message}</span>}
              </div>
              <p className="text-xs text-[#99998a] mt-1 mb-2">
                Ao preencher o formulário acima você concorda com os nossos&nbsp;
                <Link href="#" className="underline text-[#74a747]">Termos de uso</Link> e&nbsp;
                <Link href="#" className="underline text-[#74a747]">Política de Privacidade</Link>.
              </p>
              <Button
                type="submit"
                className="w-full h-11 bg-[#74a747] text-white rounded-md font-semibold mt-2 transition disabled:opacity-60"
                disabled={status === "loading" || !isValid || isSubmitting}
              >
                {status === "loading" ? "Cadastrando..." : "Continuar"}
              </Button>
              {status === "success" && (
                <div className="mt-3 bg-green-50 border border-green-200 text-green-700 text-center rounded-lg p-3">
                  Cadastro realizado com sucesso!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-end bg-[#f5f5dc] relative overflow-hidden">
      <div className="absolute top-6 left-6 z-20">
        <img src="/logos/Frame-logo.svg" alt="Logo Comeat" />
      </div>
      <div className="custom-style">
        <div className="hidden lg:block absolute left-0 top-0 w-[63vw] h-full z-0 pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              borderTopRightRadius: "60vw",
              borderBottomRightRadius: "56vw",
              background: "#e6e5c7",
            }}
          />
          <img
            src="/img/padrao-cadeira-de-roda.png"
            alt="Ilustração"
            className="absolute left-1/9 top-12 max-h-[600px] z-10 pointer-events-none"
          />
        </div>
        <div className="relative flex-1 flex justify-end items-center w-full z-10">
          <div className="w-full max-w-md mx-8 my-10 bg-white rounded-2xl shadow-xl p-10 flex flex-col gap-6">
            <h1 className="text-center text-2xl font-bold mb-2 text-[#232213]">Crie seu cadastro</h1>
            <p className="text-xs text-[#83836a] text-center mb-1">
              Os campos com <span className="text-[#74a747]">*</span> são obrigatórios.
            </p>
            <form className="flex flex-col gap-" onSubmit={handleSubmit(handleFormSubmit)}>
              <div>
                <label className="text-sm font-medium text-[#232213] mb-1 block">E-mail *</label>
                <Input type="email" placeholder="email.do.usuario@email.com" {...register("email")} className={errors.email ? "border-red-500" : ""} />
                {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#232213] mb-1 block">Nome *</label>
                  <Input type="text" placeholder="usuário" {...register("nome")} className={errors.nome ? "border-red-500" : ""} />
                  {errors.nome && <span className="text-xs text-red-500">{errors.nome.message}</span>}
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#232213] mb-1 block">Sobrenome *</label>
                  <Input type="text" {...register("sobrenome")} className={errors.sobrenome ? "border-red-500" : ""} />
                  {errors.sobrenome && <span className="text-xs text-red-500">{errors.sobrenome.message}</span>}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-[#232213] mb-1 block">Data de Nascimento *</label>
                <div className="flex gap-2">
                  <Input type="text" placeholder="DD" maxLength={2} {...register("dia")} className="w-[30%] text-center" />
                  <Input type="text" placeholder="MM" maxLength={2} {...register("mes")} className="w-[30%] text-center" />
                  <Input type="text" placeholder="YYYY" maxLength={4} {...register("ano")} className="w-[40%] text-center" />
                </div>
                {(errors.dia || errors.mes || errors.ano) && (
                  <span className="text-xs text-red-500 block mt-1">
                    {errors.dia?.message || errors.mes?.message || errors.ano?.message}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#232213] mb-1 block">CPF</label>
                  <Input type="text" placeholder="000.000.000-10" {...register("cpf")} className={errors.cpf ? "border-red-500" : ""} />
                  {errors.cpf && <span className="text-xs text-red-500">{errors.cpf.message}</span>}
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#232213] mb-1 block">Telefone *</label>
                  <Input type="tel" placeholder="+55 67 9 0102-0304" {...register("telefone")} className={errors.telefone ? "border-red-500" : ""} />
                  {errors.telefone && <span className="text-xs text-red-500">{errors.telefone.message}</span>}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-[#232213] mb-1 block">Senha *</label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Mínimo de 6 caracteres"
                    {...register("senha")}
                    className={`pr-10 ${errors.senha ? "border-red-500" : ""}`}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    tabIndex={-1}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      {showPassword ? (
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
                {errors.senha && <span className="text-xs text-red-500">{errors.senha.message}</span>}
              </div>
              <p className="text-xs text-[#99998a] mt-1 mb-2">
                Ao preencher o formulário acima você concorda com os nossos&nbsp;
                <Link href="#" className="underline text-[#74a747]">Termos de uso</Link> e&nbsp;
                <Link href="#" className="underline text-[#74a747]">Política de Privacidade</Link>.
              </p>
              <Button
                type="submit"
                className="w-full h-11 bg-[#74a747] text-white rounded-md font-semibold mt-2 transition disabled:opacity-60"
                disabled={status === "loading" || !isValid || isSubmitting}
              >
                {status === "loading" ? "Cadastrando..." : "Continuar"}
              </Button>
              {status === "success" && (
                <div className="mt-3 bg-green-50 border border-green-200 text-green-700 text-center rounded-lg p-3">
                  Cadastro realizado com sucesso!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
