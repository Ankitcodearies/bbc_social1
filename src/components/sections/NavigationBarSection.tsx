// import { useRouter } from "next/navigation";
// // import { useAuth } from "@/app/Auth/context"; // adjust if your context is elsewhere
// import {  useAuth } from "@/app/Auth/context/AuthContext"
// import EmailAuthForm from "@/components/sections/EmailAuthForm"; // adjust if your component path differs
// import SignInButtons from "@/components/sections/SignInButtons"; // adjust path if needed
// import { BellIcon, SearchIcon, MenuIcon } from "lucide-react";
// import React, { useState } from "react";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import {
//   NavigationMenu,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
// } from "@/components/ui/navigation-menu";
// import { Button } from "@/components/ui/button";
// import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// export const NavigationBarSection = (): JSX.Element => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const pathname = usePathname();

//   // Navigation menu items data
//   const menuItems = [
//     { label: "Home", href: "/" },
//     { label: "Explore", href: "/explore" },
//     { label: "Friends", href: "/friends" },
//     { label: "Messages", href: "/messages" },
//     { label: "Settings", href: "/settings" },
//   ];

//   return (
//     <header className="w-full h-[72px] bg-[#6c3b9f] flex items-center justify-between px-4 md:px-12 lg:px-24">
//       {/* Logo and Brand Name */}
//       <Link href="/" className="flex items-center gap-1 md:gap-2">
//         <div className="w-[30px] h-[30px] bg-white rounded-full flex items-center justify-center">
//           <span className="text-[#6c3b9f] font-bold text-lg">B</span>
//         </div>
//         <div className="p-1 md:p-2.5">
//           <h1 className="font-['Sofia_Sans',sans-serif] font-bold text-[#f6eeff] text-lg md:text-xl lg:text-[28px]">
//             BBC Social Sissy
//           </h1>
//         </div>
//       </Link>

//       {/* Desktop Navigation Menu */}
//       <NavigationMenu className="mx-auto hidden md:block">
//         <NavigationMenuList className="flex items-center gap-3">
//           {menuItems.map((item, index) => (
//             <NavigationMenuItem key={index}>
//               <NavigationMenuLink asChild>
//                 <Link
//                   href={item.href}
//                   className={`p-2.5 font-['Poppins',sans-serif] text-base lg:text-lg cursor-pointer hover:text-[#ffc6f2] transition-colors ${
//                     pathname === item.href
//                       ? "font-bold text-[#ffc6f2]"
//                       : "font-medium text-[#f6eeff]"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               </NavigationMenuLink>
//             </NavigationMenuItem>
//           ))}
//         </NavigationMenuList>
//       </NavigationMenu>

//       {/* Right Side Icons and Profile */}
//       <div className="flex items-center gap-3 md:gap-5">
//         <SearchIcon className="w-5 h-5 md:w-6 md:h-6 text-[#f6eeff] cursor-pointer hover:text-white transition-colors" />
//         <BellIcon className="w-5 h-5 md:w-6 md:h-6 text-[#f6eeff] cursor-pointer hover:text-white transition-colors" />
//         {/* <Avatar className="w-[33px] h-[34px] border border-solid border-[#f6eeff] cursor-pointer hover:border-white transition-colors">
//           <AvatarImage
//             src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
//             alt="Profile"
//           />
//         </Avatar> */}
//        {/* Desktop auth buttons (visible on md+ screens) */}
// <div className="hidden md:flex items-center gap-2">
//   <Link href="/login" passHref>
//     <Button
//       asChild
//       variant="ghost"
//       size="sm"
//       className="px-3 py-1 text-[#f6eeff] border border-solid border-transparent hover:border-white transition-colors"
//     >
//       <a>Login</a>
//     </Button>
//   </Link>

//   <Link href="/signup" passHref>
//     <Button asChild size="sm" className="px-3 py-1">
//       <a>Sign Up</a>
//     </Button>
//   </Link>
// </div>

//         {/* Mobile Menu Button */}
//         <Sheet>
//           <SheetTrigger asChild>
//             <Button variant="ghost" size="sm" className="md:hidden p-0 h-auto">
//               <MenuIcon className="w-6 h-6 text-[#f6eeff] hover:text-white transition-colors" />
//             </Button>
//           </SheetTrigger>
//           <SheetContent
//             side="right"
//             className="w-[280px] bg-[#6c3b9f] border-l border-[#9c5cb1]"
//           >
//             <div className="flex flex-col h-full">
//               {/* Mobile Menu Header */}
//               <div className="flex items-center justify-between mb-8">
//                 <h2 className="font-['Sofia_Sans',sans-serif] font-bold text-[#f6eeff] text-xl">
//                   Menu
//                 </h2>
//               </div>

//               {/* Mobile Navigation Menu */}
//               <nav className="flex-1">
//                 <ul className="space-y-4">
//                   {menuItems.map((item, index) => (
//                     <li key={index}>
//                       <Link href={item.href}>
//                         <button
//                           className={`block w-full p-3 font-['Poppins',sans-serif] text-lg cursor-pointer hover:bg-[#9c5cb1] rounded-lg transition-colors text-left ${
//                             pathname === item.href
//                               ? "font-bold text-[#ffc6f2] bg-[#9c5cb1]"
//                               : "font-medium text-[#f6eeff]"
//                           }`}
//                         >
//                           {item.label}
//                         </button>
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </nav>

//               {/* Mobile Menu Footer */}
//               <div className="border-t border-[#9c5cb1] pt-4">
//                 <div className="flex items-center gap-3 mb-4">
//                   <Avatar className="w-10 h-10 border border-solid border-[#f6eeff]">
//                     <AvatarImage
//                       src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
//                       alt="Profile"
//                     />
//                   </Avatar>
//                   <div>
//                     <p className="font-medium text-[#f6eeff] text-sm">
//                       William Sal
//                     </p>
//                     <p className="text-[#ffc6f2] text-xs">@loverboi</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </SheetContent>
//         </Sheet>
//       </div>
//     </header>
//   );
// };

import { useRouter } from "next/navigation";
// import { useAuth } from "@/app/Auth/context"; // adjust if your context is elsewhere
import { useAuth } from "@/app/Auth/context/AuthContext";
import EmailAuthForm from "@/components/sections/EmailAuthForm"; // adjust if your component path differs
import SignInButtons from "@/components/sections/SignInButtons"; // adjust path if needed
import { BellIcon, SearchIcon, MenuIcon } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const NavigationBarSection = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Navigation menu items data
  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Explore", href: "/explore" },
    { label: "Friends", href: "/friends" },
    { label: "Messages", href: "/messages" },
    { label: "Settings", href: "/settings" },
  ];

  // Handle login button click - navigate to your auth page
  const handleLoginClick = () => {
    router.push("/Auth"); // or whatever route your auth page is on
  };

  // Handle signup button click - navigate to your auth page
  const handleSignupClick = () => {
    router.push("/Auth"); // or whatever route your auth page is on
  };

  return (
    <header className="w-full h-[72px] bg-[#6c3b9f] flex items-center justify-between px-4 md:px-12 lg:px-24">
      {/* Logo and Brand Name */}
      <Link href="/" className="flex items-center gap-1 md:gap-2">
        <div className="w-[30px] h-[30px] bg-white rounded-full flex items-center justify-center">
          <span className="text-[#6c3b9f] font-bold text-lg">B</span>
        </div>
        <div className="p-1 md:p-2.5">
          <h1 className="font-['Sofia_Sans',sans-serif] font-bold text-[#f6eeff] text-lg md:text-xl lg:text-[28px]">
            BBC Social Sissy
          </h1>
        </div>
      </Link>

      {/* Desktop Navigation Menu */}
      <NavigationMenu className="mx-auto hidden md:block">
        <NavigationMenuList className="flex items-center gap-3">
          {menuItems.map((item, index) => (
            <NavigationMenuItem key={index}>
              <NavigationMenuLink asChild>
                <Link
                  href={item.href}
                  className={`p-2.5 font-['Poppins',sans-serif] text-base lg:text-lg cursor-pointer hover:text-[#ffc6f2] transition-colors ${
                    pathname === item.href
                      ? "font-bold text-[#ffc6f2]"
                      : "font-medium text-[#f6eeff]"
                  }`}
                >
                  {item.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      {/* Right Side Icons and Profile */}
      <div className="flex items-center gap-3 md:gap-5">
        <SearchIcon className="w-5 h-5 md:w-6 md:h-6 text-[#f6eeff] cursor-pointer hover:text-white transition-colors" />
        <BellIcon className="w-5 h-5 md:w-6 md:h-6 text-[#f6eeff] cursor-pointer hover:text-white transition-colors" />
         <Avatar className="w-[33px] h-[34px] border border-solid border-[#f6eeff] cursor-pointer hover:border-white transition-colors">
          <AvatarImage
            src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
            alt="Profile"
          />
        </Avatar> 
        {/* Desktop auth buttons (visible on md+ screens) */}
        <div className="hidden md:flex items-center gap-2">
          <Button
            onClick={handleLoginClick}
            variant="ghost"
            size="sm"
            className="px-3 py-1 text-[#f6eeff] border border-solid border-transparent hover:border-white transition-colors"
          >
            Login
          </Button>

          <Button
            onClick={handleSignupClick}
            variant="ghost"
            size="sm"
            className="px-3 py-1 text-[#f6eeff] border border-solid border-transparent hover:border-white transition-colors"
          >
            Sign Up
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="sm" className="md:hidden p-0 h-auto">
              <MenuIcon className="w-6 h-6 text-[#f6eeff] hover:text-white transition-colors" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[280px] bg-[#6c3b9f] border-l border-[#9c5cb1]"
          >
            <div className="flex flex-col h-full">
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-['Sofia_Sans',sans-serif] font-bold text-[#f6eeff] text-xl">
                  Menu
                </h2>
              </div>

              {/* Mobile Navigation Menu */}
              <nav className="flex-1">
                <ul className="space-y-4">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link href={item.href}>
                        <button
                          className={`block w-full p-3 font-['Poppins',sans-serif] text-lg cursor-pointer hover:bg-[#9c5cb1] rounded-lg transition-colors text-left ${
                            pathname === item.href
                              ? "font-bold text-[#ffc6f2] bg-[#9c5cb1]"
                              : "font-medium text-[#f6eeff]"
                          }`}
                        >
                          {item.label}
                        </button>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Mobile Menu Footer with Auth Buttons */}
              <div className="border-t border-[#9c5cb1] pt-4">
                {/* Mobile auth buttons */}
                <div className="flex flex-col gap-2 mb-4">
                  <Button
                    onClick={handleLoginClick}
                    variant="ghost"
                    size="sm"
                    className="w-full text-[#f6eeff] border border-solid border-transparent hover:border-white transition-colors"
                  >
                    Login
                  </Button>

                  <Button
                    onClick={handleSignupClick}
                    variant="ghost"
                    size="sm"
                    className="w-full text-[#f6eeff] border border-solid border-transparent hover:border-white transition-colors"
                  >
                    Sign Up
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 border border-solid border-[#f6eeff]">
                    <AvatarImage
                      src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"
                      alt="Profile"
                    />
                  </Avatar>
                  <div>
                    <p className="font-medium text-[#f6eeff] text-sm">
                      William Sal
                    </p>
                    <p className="text-[#ffc6f2] text-xs">@loverboi</p>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
