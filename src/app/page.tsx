
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would involve Firebase auth
    // For this prototype, we simulate successful auth
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background font-body overflow-hidden">
      {/* Branding Side */}
      <div className="md:flex-1 p-12 flex flex-col justify-between border-b md:border-b-0 md:border-r border-border bg-secondary/10">
        <div>
          <div className="w-12 h-12 bg-primary flex items-center justify-center font-black text-white text-2xl mb-8">S</div>
          <h1 className="text-6xl md:text-9xl font-black uppercase leading-[0.8] tracking-tighter text-white">
            STARK<br/><span className="text-primary">NOTES</span>
          </h1>
        </div>
        
        <div className="mt-12 space-y-6">
          <p className="text-xl md:text-2xl font-light text-muted-foreground max-w-md">
            RAPID CAPTURE PLATFORM FOR CREATORS. NO BLOAT. NO FRICTION. JUST THOUGHT.
          </p>
          <div className="flex gap-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground/50">
            <div className="flex flex-col gap-1"><span>01</span><span>LIGHTNING SPEED</span></div>
            <div className="flex flex-col gap-1"><span>02</span><span>BRUTAL DESIGN</span></div>
            <div className="flex flex-col gap-1"><span>03</span><span>AI POWERED</span></div>
          </div>
        </div>
      </div>

      {/* Auth Side */}
      <div className="md:w-[480px] p-12 flex flex-col justify-center bg-background">
        <div className="max-w-sm w-full mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-black uppercase tracking-tight mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">
              Secure access to your consciousness
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="uppercase font-bold text-[10px] tracking-widest text-muted-foreground">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@vision.com"
                  className="pl-10 h-12 bg-secondary/50 border-border focus-visible:border-primary focus-visible:ring-0"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="uppercase font-bold text-[10px] tracking-widest text-muted-foreground">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10 h-12 bg-secondary/50 border-border focus-visible:border-primary focus-visible:ring-0"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-lg group">
              {isLogin ? "Authenticate" : "Initialize"}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-muted-foreground text-sm mb-4">
              {isLogin ? "New to the platform?" : "Already a member?"}
            </p>
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-accent font-bold uppercase text-xs tracking-widest hover:underline"
            >
              {isLogin ? "Create an account" : "Sign in to account"}
            </button>
          </div>

          <div className="mt-12 text-center">
            <Link href="/dashboard" className="text-[10px] font-mono uppercase text-muted-foreground/30 hover:text-muted-foreground transition-colors">
              Continue anonymously for exploration
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
