"use client";
import React, { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const schema = z.object({
  email: z.string().min(1, "E-mail é obrigatório").email("E-mail inválido"),
  nome: z.string().min(1, "Nome é obrigatório"),
  sobrenome: z.string().min(1, "Sobrenome é obrigatório"),
  dia: z.string().min(1, "Dia é obrigatório"),
  mes: z.string().min(1, "Mês é obrigatório"),
  ano: z.string().min(1, "Ano é obrigatório"),
  cpf: z.string().min(1, "CPF é obrigatório"),
  telefone: z.string().min(1, "Telefone é obrigatório"),
  senha: z.string().min(6, "Mínimo de 6 caracteres"),
});
type FormData = z.infer<typeof schema>;

export default function CadastroMobile() {
  const [estado, setEstado] = useState<"parado"|"carregando"|"ok">("parado");
  const [verSenha, setVerSenha] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const aoEnviar = async (data: FormData) => {
    if (isSubmitting) return;
    setEstado("carregando");
    await new Promise(r => setTimeout(r, 1200));
    setEstado("ok");
    reset();
  };

  return (
    <div className="min-h-screen w-full bg-[#f5f5dc] flex flex-col pb-4">
      {/* Elipse topo com logo */}
      <div className="relative w-full h-44 bg-[#e7e6c8] rounded-b-[70px] flex flex-col items-center justify-end">
        <div className="flex flex-col items-center pt-6">
          <img
            src="/logos/Frame-logo.svg"
            alt="Comeat"
            className="h-12 mb-1"
          />
          
          <span className="text-xs text-[#716c57] mb-2">Um git push na sua fome</span>
        </div>
      </div>
      {/* Conteúdo */}
      <div className="w-full max-w-md mx-auto flex-1 px-4 flex flex-col pb-6">
        <form className="flex flex-col gap-3 pt-3" onSubmit={handleSubmit(aoEnviar)}>
          <h1 className="text-center text-2xl font-semibold mt-3 mb-1 text-[#32332b]">Crie seu cadastro</h1>
          <p className="text-xs text-[#75756e] text-center mb-2">
            Os campos com <span className="text-[#7ca441]">*</span> são de preenchimento obrigatórios e essenciais para seu cadastro.
          </p>
          <div>
            <label className="text-[15px] font-medium text-[#414133] mb-1 block">E-mail <span className="text-[#7ca441]">*</span></label>
            <Input
              type="email"
              placeholder="email.do.usuario@email.com"
              {...register("email")}
              className={`w-full rounded-md border text-base h-10 ${errors.email ? "border-red-400" : "border-[#e3e3e3]"} focus:border-[#7ca441]`}
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-[15px] font-medium text-[#414133] mb-1 block">Nome <span className="text-[#7ca441]">*</span></label>
              <Input
                type="text"
                placeholder="usuário"
                {...register("nome")}
                className={`w-full rounded-md border text-base h-10 ${errors.nome ? "border-red-400" : "border-[#e3e3e3]"} focus:border-[#7ca441]`}
                aria-invalid={!!errors.nome}
              />
              {errors.nome && <span className="text-xs text-red-500">{errors.nome.message}</span>}
            </div>
            <div className="flex-1">
              <label className="text-[15px] font-medium text-[#414133] mb-1 block">Sobrenome <span className="text-[#7ca441]">*</span></label>
              <Input
                type="text"
                {...register("sobrenome")}
                className={`w-full rounded-md border text-base h-10 ${errors.sobrenome ? "border-red-400" : "border-[#e3e3e3]"} focus:border-[#7ca441]`}
                aria-invalid={!!errors.sobrenome}
              />
              {errors.sobrenome && <span className="text-xs text-red-500">{errors.sobrenome.message}</span>}
            </div>
          </div>
          <div>
            <label className="text-[15px] font-medium text-[#414133] mb-1 block">Data de Nascimento <span className="text-[#7ca441]">*</span></label>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="DD"
                maxLength={2}
                {...register("dia")}
                className="rounded-md border text-[15px] text-center h-10 w-1/3 focus:border-[#7ca441]"
                aria-invalid={!!errors.dia}
              />
              <Input
                type="text"
                placeholder="MM"
                maxLength={2}
                {...register("mes")}
                className="rounded-md border text-[15px] text-center h-10 w-1/3 focus:border-[#7ca441]"
                aria-invalid={!!errors.mes}
              />
              <Input
                type="text"
                placeholder="YYYY"
                maxLength={4}
                {...register("ano")}
                className="rounded-md border text-[15px] text-center h-10 w-1/3 focus:border-[#7ca441]"
                aria-invalid={!!errors.ano}
              />
            </div>
            {(errors.dia || errors.mes || errors.ano) && (
              <span className="text-xs text-red-500 block mt-1">
                {errors.dia?.message || errors.mes?.message || errors.ano?.message}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-[15px] font-medium text-[#414133] mb-1 block">CPF</label>
              <Input
                type="text"
                placeholder="000.000.000-10"
                {...register("cpf")}
                className={`w-full rounded-md border text-base h-10 ${errors.cpf ? "border-red-400" : "border-[#e3e3e3]"} focus:border-[#7ca441]`}
                aria-invalid={!!errors.cpf}
              />
              {errors.cpf && <span className="text-xs text-red-500">{errors.cpf.message}</span>}
            </div>
            <div className="flex-1">
              <label className="text-[15px] font-medium text-[#414133] mb-1 block">Telefone <span className="text-[#7ca441]">*</span></label>
              <Input
                type="tel"
                placeholder="+55 67 9 0102-0304"
                {...register("telefone")}
                className={`w-full rounded-md border text-base h-10 ${errors.telefone ? "border-red-400" : "border-[#e3e3e3]"} focus:border-[#7ca441]`}
                aria-invalid={!!errors.telefone}
              />
              {errors.telefone && <span className="text-xs text-red-500">{errors.telefone.message}</span>}
            </div>
          </div>
          <div>
            <label className="text-[15px] font-medium text-[#414133] mb-1 block">Senha <span className="text-[#7ca441]">*</span></label>
            <div className="relative">
              <Input
                type={verSenha ? "text" : "password"}
                placeholder="Mínimo de 6 caracteres"
                {...register("senha")}
                className={`rounded-md border text-base h-10 pr-11 ${errors.senha ? "border-red-400" : "border-[#e3e3e3]"} focus:border-[#7ca441]`}
                aria-invalid={!!errors.senha}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label={verSenha ? "Ocultar senha" : "Mostrar senha"}
                onClick={() => setVerSenha(v => !v)}
                tabIndex={-1}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {verSenha ? (
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  ) : (
                    <>
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </>
                  )}
                </svg>
              </button>
            </div>
            {errors.senha && <span className="text-xs text-red-500">{errors.senha.message}</span>}
          </div>
          <p className="text-xs text-[#99998a] mt-2">
            Ao preencher o formulário acima você concorda com os nossos&nbsp;
            <Link href="#" className="underline text-[#74a747]">Termos de uso</Link> e nossa&nbsp;
            <Link href="#" className="underline text-[#74a747]">Política de Privacidade</Link>.
          </p>
          <Button
            type="submit"
            className="w-full h-11 bg-[#74a747] text-white rounded-md font-semibold mt-2 mb-1 transition disabled:opacity-60"
            disabled={estado === "carregando" || !isValid || isSubmitting}
          >
            {estado === "carregando" ? "Cadastrando..." : "Continuar"}
          </Button>
          {estado === "ok" && (
            <div className="mt-3 bg-green-50 border border-green-200 text-green-700 text-center rounded-lg p-3">
              Cadastro realizado com sucesso!
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
