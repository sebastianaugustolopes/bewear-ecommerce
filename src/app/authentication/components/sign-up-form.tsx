"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/src/components/ui/button";
import { Checkbox } from "@/src/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";
import { Input } from "@/src/components/ui/input";

const formSchema = z
  .object({
    name: z.string("Nome inválido.").trim().min(1, "Nome é obrigatório."),
    email: z.email("E-mail inválido."),
    password: z.string("Senha inválida.").min(8, "Senha inválida."),
    passwordConfirmation: z.string("Senha inválida.").min(8, "Senha inválida."),
  })
  .refine(
    (data) => {
      return data.password === data.passwordConfirmation;
    },
    {
      message: "As senhas não coincidem.",
      path: ["passwordConfirmation"],
    },
  );

type FormValues = z.infer<typeof formSchema>;

interface SignUpFormProps {
  onSwitchToSignIn: () => void;
}

const SignUpForm = ({ onSwitchToSignIn }: SignUpFormProps) => {
  const router = useRouter();
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      passwordConfirmation: "",
    },
  });

  async function onSubmit(values: FormValues) {
    if (!agreedToTerms) {
      toast.error("Você precisa concordar com os termos.");
      return;
    }

    await authClient.signUp.email({
      email: values.email,
      password: values.password,
      name: values.name,
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
        },
        onError: (error) => {
          if (error.error.code === "USER_ALREADY_EXISTS") {
            toast.error("E-mail já cadastrado.");
            return form.setError("email", {
              message: "E-mail já cadastrado.",
            });
          }
          toast.error(error.error.message);
        },
      },
    });
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-semibold text-gray-900">
          Crie sua conta
        </h1>
        <p className="text-gray-500">
          Crie sua conta para ter acesso aos melhores produtos.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Nome
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Digite seu nome"
                    className="h-11 border-gray-300 focus:border-gray-900 focus:ring-gray-900"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Email
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Digite seu email"
                    className="h-11 border-gray-300 focus:border-gray-900 focus:ring-gray-900"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Senha
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Digite sua senha"
                    type="password"
                    className="h-11 border-gray-300 focus:border-gray-900 focus:ring-gray-900"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="passwordConfirmation"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Confirmar senha
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Digite a sua senha novamente"
                    type="password"
                    className="h-11 border-gray-300 focus:border-gray-900 focus:ring-gray-900"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-start space-x-2">
            <Checkbox
              id="terms"
              checked={agreedToTerms}
              onCheckedChange={(checked) =>
                setAgreedToTerms(checked as boolean)
              }
              className="mt-1"
            />
            <label
              htmlFor="terms"
              className="cursor-pointer text-sm leading-relaxed text-gray-600"
            >
              Eu concordo com todos os{" "}
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 font-medium text-black hover:underline"
              >
                Termos
              </Button>
              ,{" "}
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 font-medium text-black hover:underline"
              >
                Política de Privacidade
              </Button>{" "}
              e{" "}
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 font-medium text-black hover:underline"
              >
                Taxas
              </Button>
            </label>
          </div>

          <Button
            type="submit"
            className="h-11 w-full rounded-lg bg-black font-medium text-white hover:bg-gray-800"
          >
            Cadastrar
          </Button>
        </form>
      </Form>

      {/* Switch to Sign In */}
      <div className="mt-6 text-center text-sm text-gray-600">
        Já tem uma conta?{" "}
        <Button
          type="button"
          variant="link"
          onClick={onSwitchToSignIn}
          className="h-auto p-0 font-medium text-black hover:underline"
        >
          Entre aqui
        </Button>
      </div>
    </div>
  );
};

export default SignUpForm;
