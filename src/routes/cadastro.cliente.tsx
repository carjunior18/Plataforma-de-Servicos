import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/cadastro/cliente")({
  head: () => ({ meta: [{ title: "Cadastro Cliente — ServiceHub" }] }),
  component: FormCliente,
});

function FormCliente() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [data, setData] = useState({ nome: "", email: "", telefone: "", cidade: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ ...data, role: "cliente" });
      toast.success("Conta criada com sucesso!");
      nav({ to: "/painel" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao cadastrar");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg border-2">
          <CardContent className="p-8">
            <h1 className="text-2xl font-bold">Cadastro de Cliente</h1>
            <p className="mt-1 text-sm text-muted-foreground">Preencha seus dados para criar sua conta.</p>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <Label>Nome completo</Label>
                <Input required value={data.nome} onChange={(e) => setData({ ...data, nome: e.target.value })} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>E-mail</Label>
                  <Input type="email" required value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
                </div>
                <div>
                  <Label>Telefone</Label>
                  <Input value={data.telefone} onChange={(e) => setData({ ...data, telefone: e.target.value })} placeholder="(11) 99999-9999" />
                </div>
              </div>
              <div>
                <Label>Cidade</Label>
                <Input value={data.cidade} onChange={(e) => setData({ ...data, cidade: e.target.value })} />
              </div>
              <div>
                <Label>Senha</Label>
                <Input type="password" required minLength={6} value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} />
              </div>
              <Button type="submit" className="w-full bg-brand text-brand-foreground hover:bg-brand/90" disabled={loading}>
                {loading ? "Criando..." : "Criar conta"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
