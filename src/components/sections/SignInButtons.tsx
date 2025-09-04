// "use client";

// import {
//   GoogleAuthProvider,
//   GithubAuthProvider,
//   signInWithPopup
// } from "firebase/auth";
// import { auth } from "@/app/Auth/lib/firebaseConfig";

// export default function SignInButtons() {
//   const googleProvider = new GoogleAuthProvider();
//   const githubProvider = new GithubAuthProvider();

//   const signInWithGoogle = async () => {
//     try {
//       await signInWithPopup(auth, googleProvider);
//     } catch (error) {
//       console.error("Google sign-in error:", error);
//     }
//   };

//   const signInWithGitHub = async () => {
//     try {
//       await signInWithPopup(auth, githubProvider);
//     } catch (error) {
//       console.error("GitHub sign-in error:", error);
//     }
//   };

//   return (
//     <div className="space-y-4">
//       <button
//         onClick={signInWithGoogle}
//         className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
//       >
//         Sign in with Google
//       </button>

//       <button
//         onClick={signInWithGitHub}
//         className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900"
//       >
//         Sign in with GitHub
//       </button>
//     </div>
//   );
// }


// "use client";



"use client";

import { Button } from "@/components/ui/button";
import {
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/app/Auth/lib/firebaseConfig";

export default function SignInButtons() {
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Google sign-in error:", error);
    }
  };

  const signInWithGitHub = async () => {
    try {
      await signInWithPopup(auth, githubProvider);
    } catch (error) {
      console.error("GitHub sign-in error:", error);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col">
        {/* Google button (styled like example) */}
        <Button
          onClick={signInWithGoogle}
          variant="secondary"
          className="flex w-[231px] h-[42px] items-center justify-center gap-1.5 p-2.5 bg-white rounded-md border-0 hover:bg-gray-50 transition-colors"
        >
          {/* Google SVG from example */}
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

          <span className="w-fit mt-[-0.50px] font-semibold text-black text-sm font-poppins tracking-[0] leading-[normal]">
            Sign in with Google
          </span>
        </Button>
      </div>

      <div className="flex flex-col">
        {/* GitHub button styled like example's second social button */}
        <Button
          onClick={signInWithGitHub}
          variant="secondary"
          className="flex w-[231px] h-[42px] items-center justify-center gap-1.5 p-2.5 bg-white rounded-md border-0 hover:bg-gray-50 transition-colors"
        >
          {/* Simple GitHub-style icon (monochrome) */}
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 0.5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.42 7.86 10.96.57.11.77-.25.77-.55 0-.27-.01-1-.02-1.96-3.2.7-3.88-1.46-3.88-1.46-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.45.11-3.02 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.57.23 2.73.11 3.02.74.81 1.18 1.83 1.18 3.09 0 4.44-2.71 5.4-5.29 5.68.41.35.78 1.04.78 2.1 0 1.52-.01 2.75-.01 3.12 0 .3.2.67.78.55C20.71 21.42 24 17.1 24 12c0-6.35-5.15-11.5-12-11.5z"
              fill="currentColor"
            />
          </svg>

          <span className="w-fit mt-[-0.50px] font-semibold text-black text-sm font-poppins tracking-[0] leading-[normal]">
            Sign in with GitHub
          </span>
        </Button>
      </div>
    </div>
  );
}
