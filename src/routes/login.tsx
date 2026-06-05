import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { toast } from "sonner";
import { Briefcase, User as UserIcon, Mail, Lock } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Entrar — ServiceHub" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [tipo, setTipo] = useState<"cliente" | "prestador">("cliente");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, senha, tipo);
      toast.success("Bem-vindo de volta!");
      nav({ to: "/painel" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao entrar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto flex items-center justify-center px-4 py-16">
        <Card className="w-full max-w-md border-2">
          <CardContent className="p-8">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-bold">Acessar sua conta</h1>
              <p className="mt-1 text-sm text-muted-foreground">Entre como cliente ou prestador.</p>
            </div>

            <Tabs value={tipo} onValueChange={(v) => setTipo(v as "cliente" | "prestador")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="cliente"><UserIcon className="mr-2 h-4 w-4" />Cliente</TabsTrigger>
                <TabsTrigger value="prestador"><Briefcase className="mr-2 h-4 w-4" />Prestador</TabsTrigger>
              </TabsList>
              <TabsContent value={tipo} className="mt-6">
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <Label htmlFor="email">E-mail</Label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" placeholder="voce@email.com" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="senha">Senha</Label>
                    <div className="relative mt-1">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="senha" type="password" required value={senha} onChange={(e) => setSenha(e.target.value)} className="pl-9" placeholder="••••••••" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-brand text-brand-foreground hover:bg-brand/90" disabled={loading}>
                    {loading ? "Entrando..." : `Entrar como ${tipo}`}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Não tem conta?{" "}
              <Link to="/cadastro" className="font-semibold text-primary hover:underline">
                Cadastre-se
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
