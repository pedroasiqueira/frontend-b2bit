import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function App() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: chamar sua API aqui
    console.log({ email, pass });
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_600px_at_70%_-10%,rgba(10,38,64,0.10),transparent),radial-gradient(900px_500px_at_0%_100%,rgba(255,224,0,0.06),transparent)] flex items-center justify-center p-6">
      <Card className="w-full max-w-md rounded-3xl shadow-[0_35px_80px_-20px_rgba(0,0,0,0.25)]">
        <CardContent className="p-8">
          {/* Marca */}
          <div className="mb-8 flex justify-center">
            <LogoB2Bit />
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

            <Button
              type="submit"
              className="mt-2 h-11 w-full rounded-xl bg-[#0B2C4A] hover:bg-[#09253E]"
            >
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

/** Marca “b2bit” estilizada com cores próximas (azul e amarelo) */
function LogoB2Bit() {
  return (
    <div className="select-none leading-none">
      <span className="text-[64px] font-extrabold tracking-tight text-[#0B2C4A]">
        b2b
      </span>
      <span className="text-[64px] font-extrabold tracking-tight text-[#F6C800]">
        it
      </span>
    </div>
  );
}
