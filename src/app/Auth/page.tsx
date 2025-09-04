

// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "./context/AuthContext";
// import EmailAuthForm from "@/components/sections/EmailAuthForm";

// export default function Page() {
//   const { user, loading } = useAuth();
//   const router = useRouter();

//   useEffect(() => {
//     if (!loading && user) {
//       router.push("/Auth/dashboard");

//     }
//   }, [user, loading, router]);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p>Loading...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-900">
//       <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
//         {/* Centered: EmailAuthForm spanning both columns */}
//         <div className="p-8 flex items-center justify-center md:col-span-2">
//           <EmailAuthForm />
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";
import EmailAuthForm from "@/components/sections/EmailAuthForm";

export default function Page() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [profileSetupComplete, setProfileSetupComplete] = useState(false);

  useEffect(() => {
    if (!loading && user && profileSetupComplete) {
      router.push("/Auth/dashboard");
    }
  }, [user, loading, profileSetupComplete, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Centered: EmailAuthForm spanning both columns */}
        <div className="p-8 flex items-center justify-center md:col-span-2">
          <EmailAuthForm onProfileSetupComplete={() => setProfileSetupComplete(true)} />
        </div>
      </div>
    </div>
  );
}