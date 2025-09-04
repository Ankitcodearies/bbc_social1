      
    "use client";
    import { ReactNode } from "react";
    import { AuthProvider } from "./Auth/context/AuthContext"; // path based on your project
    import { Toaster } from "@/components/ui/toaster";

    export default function Providers({ children }: { children: ReactNode }) {
    return (
        <AuthProvider>
        {children}
        <Toaster />
        </AuthProvider>
    );
    }
