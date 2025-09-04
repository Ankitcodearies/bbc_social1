// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "@/app/Auth/context/AuthContext";

// type Mode = "login" | "register" | "reset";

// export default function EmailAuthForm() {
//   const { signInWithEmail, signUpWithEmail, resetPassword } = useAuth();
//   const router = useRouter();

//   const [mode, setMode] = useState<Mode>("login");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [displayName, setDisplayName] = useState("");
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState<string | null>(null);

//   const clearState = () => {
//     setError(null);
//     setMessage(null);
//     setLoading(false);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setMessage(null);
//     setLoading(true);

//     try {
//       if (mode === "login") {
//         if (!email || !password)
//           throw new Error("Email and password are required");
//         await signInWithEmail(email, password);
//         router.push("/dashboard");
//       } else if (mode === "register") {
//         if (!email || !password)
//           throw new Error("Email and password are required");
//         await signUpWithEmail(email, password, displayName || undefined);
//         setMessage(
//           "Registration successful — verification email sent (check your inbox)."
//         );
//         // Optionally redirect after registration: router.push("/dashboard");
//       } else if (mode === "reset") {
//         if (!email) throw new Error("Please provide your email");
//         await resetPassword(email);
//         setMessage("Password reset email sent (check your inbox).");
//       }
//     } catch (err: any) {
//       setError(err.message || "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
//       <h2 className="text-2xl font-semibold mb-4">
//         {mode === "login"
//           ? "Sign in"
//           : mode === "register"
//           ? "Create account"
//           : "Reset password"}
//       </h2>

//       {error && <div className="mb-4 text-red-600">{error}</div>}
//       {message && <div className="mb-4 text-green-700">{message}</div>}

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {mode === "register" && (
//           <div>
//             <label className="block text-sm">Display name (optional)</label>
//             <input
//               type="text"
//               value={displayName}
//               onChange={(e) => setDisplayName(e.target.value)}
//               className="w-full mt-1 p-2 border rounded"
//               placeholder="Your name"
//             />
//           </div>
//         )}

//         <div>
//           <label className="block text-sm">Email</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full mt-1 p-2 border rounded"
//             placeholder="you@example.com"
//             required
//           />
//         </div>

//         {mode !== "reset" && (
//           <div>
//             <label className="block text-sm">Password</label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full mt-1 p-2 border rounded"
//               placeholder="••••••••"
//               required={mode === "login" || mode === "register"}
//               minLength={6}
//             />
//           </div>
//         )}

//         <div className="flex items-center justify-between">
//           <button
//             type="submit"
//             disabled={loading}
//             className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
//           >
//             {loading
//               ? "Please wait..."
//               : mode === "login"
//               ? "Sign in"
//               : mode === "register"
//               ? "Register"
//               : "Send reset email"}
//           </button>

//           <div className="text-sm">
//             {mode === "login" && (
//               <>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     clearState();
//                     setMode("reset");
//                   }}
//                   className="underline"
//                 >
//                   Forgot?
//                 </button>
//                 <span className="mx-2">|</span>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     clearState();
//                     setMode("register");
//                   }}
//                   className="underline"
//                 >
//                   Create account
//                 </button>
//               </>
//             )}

//             {mode === "register" && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   clearState();
//                   setMode("login");
//                 }}
//                 className="underline"
//               >
//                 Back to login
//               </button>
//             )}

//             {mode === "reset" && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   clearState();
//                   setMode("login");
//                 }}
//                 className="underline"
//               >
//                 Back to login
//               </button>
//             )}
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }

// "use client";

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { EyeIcon } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Checkbox } from "@/components/ui/checkbox";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Separator } from "@/components/ui/separator";
// import { useAuth } from "@/app/Auth/context/AuthContext";
// import SignInButtons from "@/components/sections/SignInButtons";

// type Mode = "login" | "register" | "reset";

// export default function EmailAuthForm() {
//   const { signInWithEmail, signUpWithEmail, resetPassword } = useAuth();
//   const router = useRouter();

//   const [mode, setMode] = useState<Mode>("login");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [displayName, setDisplayName] = useState("");
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState<string | null>(null);

//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);

//   const clearState = () => {
//     setError(null);
//     setMessage(null);
//     setLoading(false);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setMessage(null);
//     setLoading(true);

//     try {
//       if (mode === "login") {
//         if (!email || !password) throw new Error("Email and password are required");
//         await signInWithEmail(email, password);
//         router.push("/dashboard");
//       } else if (mode === "register") {
//         if (!email || !password) throw new Error("Email and password are required");
//         await signUpWithEmail(email, password, displayName || undefined);
//         setMessage("Registration successful — verification email sent (check your inbox).");
//       } else if (mode === "reset") {
//         if (!email) throw new Error("Please provide your email");
//         await resetPassword(email);
//         setMessage("Password reset email sent (check your inbox).");
//       }
//     } catch (err: any) {
//       setError(err?.message || "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     // Card UI is styled close to your example. This can be embedded inside the right-side column like before.
//     <Card className="bg-transparent border-0">
//       <CardContent className="p-6 relative">
//         <div className="flex flex-col w-full items-start gap-1">
//           <h1 className="font-medium text-[#111827] dark:text-[#f6eeff] text-xl font-poppins">
//             {mode === "login" ? "Login" : mode === "register" ? "Create Account" : "Reset Password"}
//           </h1>
//           <p className="text-sm text-gray-600 dark:text-[#f6eeff]">
//             {mode === "login"
//               ? "Connect, explore, and express yourself"
//               : mode === "register"
//               ? "Sign up to start connecting with amazing people"
//               : "Enter your email to receive a password reset link"}
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//           {error && <div className="text-red-600">{error}</div>}
//           {message && <div className="text-green-700">{message}</div>}

//           {mode === "register" && (
//             <div>
//               <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">Display name (optional)</Label>
//               <Input
//                 value={displayName}
//                 onChange={(e) => setDisplayName(e.target.value)}
//                 placeholder="Your name"
//                 className="mt-1 w-full"
//               />
//             </div>
//           )}

//           <div>
//             <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">Email</Label>
//             <Input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="mt-1 w-full"
//               placeholder="example@text.com"
//               required
//             />
//           </div>

//           {mode !== "reset" && (
//             <div>
//               <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">Password</Label>
//               <div className="relative mt-1">
//                 <Input
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full pr-12"
//                   placeholder={mode === "login" ? "enter your password" : "choose a password"}
//                   required={mode === "login" || mode === "register"}
//                   minLength={6}
//                 />
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-2 top-1/2 -translate-y-1/2 h-auto p-1 hover:bg-gray-100"
//                 >
//                   <EyeIcon className="w-4 h-4 text-gray-500" />
//                 </Button>
//               </div>
//             </div>
//           )}

//           <div className="flex items-center justify-between">
//             {mode === "login" && (
//               <div className="flex items-center gap-2">
//                 <Checkbox
//                   id="remember-me"
//                   checked={rememberMe}
//                   onCheckedChange={(checked) => setRememberMe(checked as boolean)}
//                   className="w-4 h-4"
//                 />
//                 <Label htmlFor="remember-me" className="text-xs cursor-pointer">
//                   Remember me
//                 </Label>
//               </div>
//             )}

//             <div className="text-sm">
//               {mode === "login" && (
//                 <>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       clearState();
//                       setMode("reset");
//                     }}
//                     className="underline"
//                   >
//                     Forgot?
//                   </button>
//                   <span className="mx-2">|</span>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       clearState();
//                       setMode("register");
//                     }}
//                     className="underline"
//                   >
//                     Create account
//                   </button>
//                 </>
//               )}

//               {mode === "register" && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     clearState();
//                     setMode("login");
//                   }}
//                   className="underline"
//                 >
//                   Back to login
//                 </button>
//               )}

//               {mode === "reset" && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     clearState();
//                     setMode("login");
//                   }}
//                   className="underline"
//                 >
//                   Back to login
//                 </button>
//               )}
//             </div>
//           </div>

//           <div className="pt-2">
//             <Button
//               type="submit"
//               disabled={loading}
//               className="w-full h-[42px] rounded-md bg-[linear-gradient(166deg,rgba(108,59,159,1)_0%,rgba(156,92,177,1)_100%)] hover:opacity-90 transition-opacity"
//             >
//               {loading
//                 ? "Please wait..."
//                 : mode === "login"
//                 ? "Login"
//                 : mode === "register"
//                 ? "Send Verification Link"
//                 : "Send reset email"}
//             </Button>
//           </div>

//           {/* OR separators like example */}
//           <div className="relative w-full mt-2">
//             <Separator className="absolute left-0 top-1/2 w-[45%] h-px bg-gray-300" />
//             <Separator className="absolute right-0 top-1/2 w-[45%] h-px bg-gray-300" />
//             <div className="text-center text-xs text-gray-400 w-full">OR</div>
//           </div>

//           {/* Social area (rendered here for completeness - can be used if you want) */}
//           <div className="flex gap-4 justify-between mt-3">
//             <Button
//               type="button"
//               variant="secondary"
//               className="flex-1 h-[42px] items-center justify-center gap-1.5 p-2.5 bg-white rounded-md border-0 hover:bg-gray-50 transition-colors"
//               onClick={() => {
//                 // optionally trigger a social sign-in from here if you want
//                 try {
//                   // do nothing by default
//                 } catch (err) {
//                   console.error(err);
//                 }
//               }}
//             >
//               <svg
//                 className="w-[13.37px] h-[13.37px]"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
//               </svg>
//               <span className="font-semibold text-black text-sm">Login with Google</span>
//             </Button>

//             <Button
//               type="button"
//               variant="secondary"
//               className="flex-1 h-[42px] items-center justify-center gap-1.5 p-2.5 bg-white rounded-md border-0 hover:bg-gray-50 transition-colors"
//             >
//               <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                 <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" fill="currentColor"/>
//               </svg>
//               <span className="font-semibold text-black text-sm">Login with Apple</span>
//             </Button>
//           </div>

//           <div className="text-center text-sm mt-4">
//             <span className="text-gray-600 dark:text-[#f6eeff]">Don't have an account? </span>
//             <button
//               type="button"
//               onClick={() => {
//                 clearState();
//                 setMode("register");
//               }}
//               className="font-semibold text-[#6c3b9f] underline"
//             >
//               Sign Up
//             </button>
//           </div>
//         </form>
//       </CardContent>
//     </Card>
//   );
// }

// "use client";

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { EyeIcon } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Checkbox } from "@/components/ui/checkbox";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Separator } from "@/components/ui/separator";
// import { useAuth } from "@/app/Auth/context/AuthContext";
// import {
//   GoogleAuthProvider,
//   GithubAuthProvider,
//   signInWithPopup,
// } from "firebase/auth";
// import { auth } from "@/app/Auth/lib/firebaseConfig";

// type Mode = "login" | "register" | "reset";

// export default function EmailAuthForm() {
//   const { signInWithEmail, signUpWithEmail, resetPassword } = useAuth();
//   const router = useRouter();

//   const [mode, setMode] = useState<Mode>("login");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [displayName, setDisplayName] = useState("");
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState<string | null>(null);

//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);

//   // --- Social sign-in providers (same logic as your SignInButtons) ---
//   const googleProvider = new GoogleAuthProvider();
//   const githubProvider = new GithubAuthProvider();

//   const signInWithGoogle = async () => {
//     try {
//       await signInWithPopup(auth, googleProvider);
//       // auth state listener in your app/page will handle redirects
//     } catch (error) {
//       console.error("Google sign-in error:", error);
//       setError("Google sign-in failed. Check console for details.");
//     }
//   };

//   const signInWithGitHub = async () => {
//     try {
//       await signInWithPopup(auth, githubProvider);
//     } catch (error) {
//       console.error("GitHub sign-in error:", error);
//       setError("GitHub sign-in failed. Check console for details.");
//     }
//   };
//   // --------------------------------------------------------------------

//   const clearState = () => {
//     setError(null);
//     setMessage(null);
//     setLoading(false);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setMessage(null);
//     setLoading(true);

//     try {
//       if (mode === "login") {
//         if (!email || !password) throw new Error("Email and password are required");
//         await signInWithEmail(email, password);
//         router.push("/dashboard");
//       } else if (mode === "register") {
//         if (!email || !password) throw new Error("Email and password are required");
//         await signUpWithEmail(email, password, displayName || undefined);
//         setMessage("Registration successful — verification email sent (check your inbox).");
//       } else if (mode === "reset") {
//         if (!email) throw new Error("Please provide your email");
//         await resetPassword(email);
//         setMessage("Password reset email sent (check your inbox).");
//       }
//     } catch (err: any) {
//       setError(err?.message || "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     // Card UI is styled close to your example. This can be embedded inside the right-side column like before.
//     <Card className="bg-transparent border-0 max-w-lg w-full mx-auto shadow-lg rounded-xl">
//       <CardContent className="p-8 relative">
//         <div className="flex flex-col w-full items-start gap-1">
//           <h1 className="font-medium text-[#111827] dark:text-[#f6eeff] text-2xl font-poppins">
//             {mode === "login" ? "Login" : mode === "register" ? "Create Account" : "Reset Password"}
//           </h1>
//           <p className="text-base text-gray-600 dark:text-[#f6eeff]">
//             {mode === "login"
//               ? "Connect, explore, and express yourself"
//               : mode === "register"
//               ? "Sign up to start connecting with amazing people"
//               : "Enter your email to receive a password reset link"}
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//           {error && <div className="text-red-600">{error}</div>}
//           {message && <div className="text-green-700">{message}</div>}

//           {mode === "register" && (
//             <div>
//               <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">Display name (optional)</Label>
//               <Input
//                 value={displayName}
//                 onChange={(e) => setDisplayName(e.target.value)}
//                 placeholder="Your name"
//                 className="mt-1 w-full"
//               />
//             </div>
//           )}

//           <div>
//             <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">Email</Label>
//             <Input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="mt-1 w-full"
//               placeholder="example@text.com"
//               required
//             />
//           </div>

//           {mode !== "reset" && (
//             <div>
//               <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">Password</Label>
//               <div className="relative mt-1">
//                 <Input
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full pr-12"
//                   placeholder={mode === "login" ? "enter your password" : "choose a password"}
//                   required={mode === "login" || mode === "register"}
//                   minLength={6}
//                 />
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-2 top-1/2 -translate-y-1/2 h-auto p-1 hover:bg-gray-100"
//                 >
//                   <EyeIcon className="w-4 h-4 text-gray-500" />
//                 </Button>
//               </div>
//             </div>
//           )}

//           <div className="flex items-center justify-between">
//             {mode === "login" && (
//               <div className="flex items-center gap-2">
//                 <Checkbox
//                   id="remember-me"
//                   checked={rememberMe}
//                   onCheckedChange={(checked) => setRememberMe(checked as boolean)}
//                   className="w-4 h-4"
//                 />
//                 <Label htmlFor="remember-me" className="text-xs cursor-pointer">
//                   Remember me
//                 </Label>
//               </div>
//             )}

//             <div className="text-sm">
//               {mode === "login" && (
//                 <>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       clearState();
//                       setMode("reset");
//                     }}
//                     className="underline"
//                   >
//                     Forgot?
//                   </button>
//                   <span className="mx-2">|</span>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       clearState();
//                       setMode("register");
//                     }}
//                     className="underline"
//                   >
//                     Create account
//                   </button>
//                 </>
//               )}

//               {mode === "register" && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     clearState();
//                     setMode("login");
//                   }}
//                   className="underline"
//                 >
//                   Back to login
//                 </button>
//               )}

//               {mode === "reset" && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     clearState();
//                     setMode("login");
//                   }}
//                   className="underline"
//                 >
//                   Back to login
//                 </button>
//               )}
//             </div>
//           </div>

//           <div className="pt-2">
//             <Button
//               type="submit"
//               disabled={loading}
//               className="w-full h-[42px] rounded-md bg-[linear-gradient(166deg,rgba(108,59,159,1)_0%,rgba(156,92,177,1)_100%)] hover:opacity-90 transition-opacity"
//             >
//               {loading
//                 ? "Please wait..."
//                 : mode === "login"
//                 ? "Login"
//                 : mode === "register"
//                 ? "Send Verification Link"
//                 : "Send reset email"}
//             </Button>
//           </div>

//           {/* OR separators like example */}
//           <div className="relative w-full mt-2">
//             <Separator className="absolute left-0 top-1/2 w-[45%] h-px bg-gray-300" />
//             <Separator className="absolute right-0 top-1/2 w-[45%] h-px bg-gray-300" />
//             <div className="text-center text-xs text-gray-400 w-full">OR</div>
//           </div>

//           {/* Social area now calls the same signInWithPopup functions */}
//           <div className="flex gap-4 justify-between mt-3">
//             <Button
//               type="button"
//               variant="secondary"
//               className="flex-1 h-[42px] items-center justify-center gap-1.5 p-2.5 bg-white rounded-md border-0 hover:bg-gray-50 transition-colors"
//               onClick={signInWithGoogle}
//             >
//               <svg
//                 className="w-[13.37px] h-[13.37px]"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
//                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
//                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
//                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
//               </svg>
//               <span className="font-semibold text-black text-sm">Login with Google</span>
//             </Button>

//             <Button
//               type="button"
//               variant="secondary"
//               className="flex-1 h-[42px] items-center justify-center gap-1.5 p-2.5 bg-white rounded-md border-0 hover:bg-gray-50 transition-colors"
//               onClick={signInWithGitHub}
//             >
//               <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                 <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" fill="currentColor"/>
//               </svg>
//               <span className="font-semibold text-black text-sm">Login with GitHub</span>
//             </Button>
//           </div>

//           <div className="text-center text-sm mt-4">
//             <span className="text-gray-600 dark:text-[#f6eeff]">Don't have an account? </span>
//             <button
//               type="button"
//               onClick={() => {
//                 clearState();
//                 setMode("register");
//               }}
//               className="font-semibold text-[#6c3b9f] underline"
//             >
//               Sign Up
//             </button>
//           </div>
//         </form>
//       </CardContent>
//     </Card>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EyeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/app/Auth/context/AuthContext";
import {
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/app/Auth/lib/firebaseConfig";

type Mode = "login" | "register" | "reset" | "profile-setup";

export default function EmailAuthForm({
  onProfileSetupComplete,
}: {
  onProfileSetupComplete?: () => void;
}) {
  const { signInWithEmail, signUpWithEmail, resetPassword } = useAuth();
  const router = useRouter();

  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Profile setup fields
  const [genderIdentity, setGenderIdentity] = useState("");
  const [role, setRole] = useState("");
  const [selectedKinks, setSelectedKinks] = useState<string[]>([]);

  // Kinks/Interests options exactly as shown in the image
  const kinksOptions = [
    "Bondage",
    "Discipline",
    "Femdom",
    "Sissy",
    "Role",
    "Massage",
    "Teasing",
    "Cuckold",
    "Bdsm",
    "Tumble",
    "Oral",
    "Obedience",
    "Yoga",
    "Rimming",
    "Public",
    "Domination",
    "Kissing",
    "Group",
    "Wax",
    "Romantic",
  ];

  // --- Social sign-in providers (same logic as your SignInButtons) ---
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      // Check if user needs profile setup (new user)
      if (
        result.user.metadata.creationTime ===
        result.user.metadata.lastSignInTime
      ) {
        // New user - show profile setup
        setMode("profile-setup");
      } else {
        // Existing user - go to dashboard
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Google sign-in error:", error);
      setError("Google sign-in failed. Check console for details.");
    }
  };

  const signInWithGitHub = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      // Check if user needs profile setup (new user)
      if (
        result.user.metadata.creationTime ===
        result.user.metadata.lastSignInTime
      ) {
        // New user - show profile setup
        setMode("profile-setup");
      } else {
        // Existing user - go to dashboard
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("GitHub sign-in error:", error);
      setError("GitHub sign-in failed. Check console for details.");
    }
  };
  // --------------------------------------------------------------------

  const clearState = () => {
    setError(null);
    setMessage(null);
    setLoading(false);
  };

  const toggleKink = (kink: string) => {
    setSelectedKinks((prev) =>
      prev.includes(kink) ? prev.filter((k) => k !== kink) : [...prev, kink]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      if (mode === "login") {
        if (!email || !password)
          throw new Error("Email and password are required");
        await signInWithEmail(email, password);
        router.push("/dashboard");
      } else if (mode === "register") {
        if (!email || !password)
          throw new Error("Email and password are required");
        await signUpWithEmail(email, password, displayName || undefined);
        setMessage(
          "Registration successful — verification email sent (check your inbox)."
        );
        // Immediately move to profile setup after successful registration
        setTimeout(() => {
          setMode("profile-setup");
          setMessage(null);
        }, 1500);
      } else if (mode === "reset") {
        if (!email) throw new Error("Please provide your email");
        await resetPassword(email);
        setMessage("Password reset email sent (check your inbox).");
      } else if (mode === "profile-setup") {
        // Handle profile setup submission
        if (!genderIdentity || !role) {
          throw new Error("Please fill in all required fields");
        }

        // Here you would typically save the profile data to your backend/Firebase
        console.log("Profile setup data:", {
          genderIdentity,
          role,
          selectedKinks,
        });

        setMessage("Profile setup completed successfully!");
        onProfileSetupComplete?.();
        setTimeout(() => {
          router.push("/Auth/dashboard");
        }, 1000);
      }
    } catch (err: any) {
      setError(err?.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  // Profile Setup UI
  if (mode === "profile-setup") {
    return (
      <Card className="bg-transparent border-0 max-w-lg w-full mx-auto shadow-lg rounded-xl">
        <CardContent className="p-8 relative">
          <div className="flex flex-col w-full items-start gap-1">
            <h1 className="font-medium text-[#111827] dark:text-[#f6eeff] text-2xl font-poppins">
              Profile Setup
            </h1>
            <p className="text-base text-gray-600 dark:text-[#f6eeff]">
              This information helps us create a personalised experience for you
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && <div className="text-red-600">{error}</div>}
            {message && <div className="text-green-700">{message}</div>}

            <div>
              <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">
                Gender Identity
              </Label>
              <select
                value={genderIdentity}
                onChange={(e) => setGenderIdentity(e.target.value)}
                className="mt-1 w-full border rounded p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                required
              >
                <option value="">Select gender identity</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-binary</option>
                <option value="transgender">Transgender</option>
                <option value="prefer-not">Prefer not to say</option>
              </select>
            </div>

            <div>
              <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">
                Role
              </Label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1 w-full border rounded p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                required
              >
                <option value="">Select role</option>
                <option value="dom">Dominant</option>
                <option value="sub">Submissive</option>
                <option value="switch">Switch</option>
                <option value="observer">Observer</option>
              </select>
            </div>

            <div>
              <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff] mb-3 block">
                Kinks/ Interests
              </Label>
              <div className="flex flex-wrap gap-2">
                {kinksOptions.map((kink) => (
                  <button
                    key={kink}
                    type="button"
                    onClick={() => toggleKink(kink)}
                    className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                      selectedKinks.includes(kink)
                        ? "bg-[#6c3b9f] text-white border-[#6c3b9f]"
                        : "bg-transparent text-gray-300 border-gray-500 hover:border-gray-400"
                    }`}
                  >
                    {kink}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-[42px] rounded-md bg-[linear-gradient(166deg,rgba(108,59,159,1)_0%,rgba(156,92,177,1)_100%)] hover:opacity-90 transition-opacity"
              >
                {loading ? "Please wait..." : "Submit Password"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  }

  // Original authentication UI (login/register/reset)
  return (
    <Card className="bg-transparent border-0 max-w-lg w-full mx-auto shadow-lg rounded-xl">
      <CardContent className="p-8 relative">
        <div className="flex flex-col w-full items-start gap-1">
          <h1 className="font-medium text-[#111827] dark:text-[#f6eeff] text-2xl font-poppins">
            {mode === "login"
              ? "Login"
              : mode === "register"
              ? "Create Account"
              : "Reset Password"}
          </h1>
          <p className="text-base text-gray-600 dark:text-[#f6eeff]">
            {mode === "login"
              ? "Connect, explore, and express yourself"
              : mode === "register"
              ? "Sign up to start connecting with amazing people"
              : "Enter your email to receive a password reset link"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && <div className="text-red-600">{error}</div>}
          {message && <div className="text-green-700">{message}</div>}

          {mode === "register" && (
            <div>
              <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">
                Display name (optional)
              </Label>
              <Input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full"
              />
            </div>
          )}

          <div>
            <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">
              Email
            </Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full"
              placeholder="example@text.com"
              required
            />
          </div>

          {mode !== "reset" && (
            <div>
              <Label className="text-sm font-poppins text-gray-700 dark:text-[#f6eeff]">
                Password
              </Label>
              <div className="relative mt-1">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-12"
                  placeholder={
                    mode === "login"
                      ? "enter your password"
                      : "choose a password"
                  }
                  required={mode === "login" || mode === "register"}
                  minLength={6}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-auto p-1 hover:bg-gray-100"
                >
                  <EyeIcon className="w-4 h-4 text-gray-500" />
                </Button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            {mode === "login" && (
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember-me"
                  checked={rememberMe}
                  onCheckedChange={(checked) =>
                    setRememberMe(checked as boolean)
                  }
                  className="w-4 h-4"
                />
                <Label htmlFor="remember-me" className="text-xs cursor-pointer">
                  Remember me
                </Label>
              </div>
            )}

            <div className="text-sm">
              {mode === "login" && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      clearState();
                      setMode("reset");
                    }}
                    className="underline"
                  >
                    Forgot?
                  </button>
                  <span className="mx-2">|</span>
                  <button
                    type="button"
                    onClick={() => {
                      clearState();
                      setMode("register");
                    }}
                    className="underline"
                  >
                    Create account
                  </button>
                </>
              )}

              {mode === "register" && (
                <button
                  type="button"
                  onClick={() => {
                    clearState();
                    setMode("login");
                  }}
                  className="underline"
                >
                  Back to login
                </button>
              )}

              {mode === "reset" && (
                <button
                  type="button"
                  onClick={() => {
                    clearState();
                    setMode("login");
                  }}
                  className="underline"
                >
                  Back to login
                </button>
              )}
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-[42px] rounded-md bg-[linear-gradient(166deg,rgba(108,59,159,1)_0%,rgba(156,92,177,1)_100%)] hover:opacity-90 transition-opacity"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Login"
                : mode === "register"
                ? "Send Verification Link"
                : "Send reset email"}
            </Button>
          </div>

          {/* OR separators like example */}
          <div className="relative w-full mt-2">
            <Separator className="absolute left-0 top-1/2 w-[45%] h-px bg-gray-300" />
            <Separator className="absolute right-0 top-1/2 w-[45%] h-px bg-gray-300" />
            <div className="text-center text-xs text-gray-400 w-full">OR</div>
          </div>

          {/* Social area now calls the same signInWithPopup functions */}
          <div className="flex gap-4 justify-between mt-3">
            <Button
              type="button"
              variant="secondary"
              className="flex-1 h-[42px] items-center justify-center gap-1.5 p-2.5 bg-white rounded-md border-0 hover:bg-gray-50 transition-colors"
              onClick={signInWithGoogle}
            >
              <svg
                className="w-[13.37px] h-[13.37px]"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span className="font-semibold text-black text-sm">
                Login with Google
              </span>
            </Button>

            <Button
              type="button"
              variant="secondary"
              className="flex-1 h-[42px] items-center justify-center gap-1.5 p-2.5 bg-white rounded-md border-0 hover:bg-gray-50 transition-colors"
              onClick={signInWithGitHub}
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
                  fill="currentColor"
                />
              </svg>
              <span className="font-semibold text-black text-sm">
                Login with GitHub
              </span>
            </Button>
          </div>

          <div className="text-center text-sm mt-4">
            <span className="text-gray-600 dark:text-[#f6eeff]">
              Don't have an account?{" "}
            </span>
            <button
              type="button"
              onClick={() => {
                clearState();
                setMode("register");
              }}
              className="font-semibold text-[#6c3b9f] underline"
            >
              Sign Up
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
