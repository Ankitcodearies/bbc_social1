// import { BellIcon, SearchIcon } from "lucide-react";
// import React from "react";
// import { Avatar, AvatarImage } from "../../../components/ui/avatar";
// import {
//   NavigationMenu,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
// } from "../../../components/ui/navigation-menu";

// export const NavigationBarSection = (): JSX.Element => {
//   // Navigation menu items data
//   const menuItems = [
//     { label: "Home", active: true },
//     { label: "Explore", active: false },
//     { label: "Friends", active: false },
//     { label: "Messages", active: false },
//     { label: "Settings", active: false },
//   ];

//   return (
//     <header className="w-full h-[72px] bg-[#6c3b9f] flex items-center justify-between px-24">
//       {/* Logo and Brand Name */}
//       <div className="flex items-center gap-2">
//         <img className="w-[30px] h-[30px]" alt="Icon" src="/icon.svg" />
//         <div className="p-2.5">
//           <h1 className="[font-family:'Sofia_Sans',Helvetica] font-bold text-[#f6eeff] text-[28px]">
//             BBC Social Sissy
//           </h1>
//         </div>
//       </div>

//       {/* Navigation Menu */}
//       <NavigationMenu className="mx-auto">
//         <NavigationMenuList className="flex items-center gap-3">
//           {menuItems.map((item, index) => (
//             <NavigationMenuItem key={index}>
//               <NavigationMenuLink
//                 className={`p-2.5 [font-family:'Poppins',Helvetica] text-lg ${
//                   item.active
//                     ? "font-bold text-[#ffc6f2]"
//                     : "font-medium text-[#f6eeff]"
//                 }`}
//               >
//                 {item.label}
//               </NavigationMenuLink>
//             </NavigationMenuItem>
//           ))}
//         </NavigationMenuList>
//       </NavigationMenu>

//       {/* Right Side Icons and Profile */}
//       <div className="flex items-center gap-5">
//         <SearchIcon className="w-6 h-6 text-[#f6eeff]" />
//         <BellIcon className="w-6 h-6 text-[#f6eeff]" />
//         <Avatar className="w-[33px] h-[34px] border border-solid border-[#f6eeff]">
//           <AvatarImage src="..//profile-1.png" alt="Profile" />
//         </Avatar>
//       </div>
//     </header>
//   );
// };


