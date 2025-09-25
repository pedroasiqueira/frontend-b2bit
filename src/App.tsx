import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import axios from "axios";

export default function App() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await axios.post(
        "https://api.homologation.cliqdrive.com.br/auth/login/",
        {
          email,
          password: pass
        },
        {
          headers: {
            "Accept": "application/json;version=v1_web",
            "Content-Type": "application/json"
          }
        }
      );
      
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const errorMessage = err.response?.data?.detail || err.response?.data?.message || "Erro ao fazer login. Tente novamente.";
        setError(errorMessage);
      } else {
        setError("Ocorreu um erro inesperado. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_600px_at_70%_-10%,rgba(10,38,64,0.10),transparent),radial-gradient(900px_500px_at_0%_100%,rgba(255,224,0,0.06),transparent)] flex items-center justify-center p-6">
      <Card className="w-full max-w-sm rounded-3xl shadow-[0_35px_80px_-20px_rgba(0,0,0,0.25)]">
        <CardContent className="p-8">
          {/* Marca */}
          <div className="mb-8 flex justify-center">
            <img src="/B2BitLogo.png" alt="B2Bit Logo" className="h-16" />
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/80">
                E-mail
              </label>
              <Input
                placeholder="@gmail.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 bg-muted/50"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/80">
                Password
              </label>
              <Input
                placeholder="****************"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="h-11 bg-muted/50"
                required
              />
            </div>

            {error && (
              <div className="text-sm text-red-500 font-medium">{error}</div>
            )}

            <Button
              type="submit"
              className="mt-2 h-11 w-full rounded-xl bg-[#0B2C4A] hover:bg-[#09253E]"
              disabled={loading}
            >
              {loading ? "Carregando..." : "Entrar"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

