"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lock, User, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate auth
        setTimeout(() => {
            router.push("/admin/dashboard");
        }, 1000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
            <Card className="w-full max-w-md border-none shadow-2xl rounded-3xl overflow-hidden">
                <CardHeader className="bg-primary text-white p-10 text-center">
                    <CardTitle className="text-3xl font-montserrat font-bold italic">Admin Access</CardTitle>
                    <CardDescription className="text-white/60 mt-2">GS Plywood Industries CMS</CardDescription>
                </CardHeader>
                <CardContent className="p-10 bg-white">
                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                                <User className="h-3 w-3" /> Username
                            </label>
                            <Input placeholder="admin_user" className="h-12 bg-muted/50 border-none px-4" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                                <Lock className="h-3 w-3" /> Password
                            </label>
                            <div className="relative">
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="h-12 bg-muted/50 border-none px-4 pr-12"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>
                        <Button className="w-full h-14 bg-primary hover:bg-primary/90 font-bold text-lg shadow-lg" disabled={loading}>
                            {loading ? "Authenticating..." : "Sign In to CMS"}
                        </Button>
                    </form>
                    <p className="mt-8 text-center text-xs text-muted-foreground">
                        Restricted access. Unauthorized attempts will be logged.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
