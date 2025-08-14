// import {
//   BookmarkIcon,
//   CrownIcon,
//   HeartIcon,
//   MoreHorizontalIcon,
//   StarIcon,
//   TvIcon,
//   UsersIcon,
// } from "lucide-react";
// import React from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";

// export const LeftNavigationSection = (): JSX.Element => {
//   // Navigation menu items data
//   const navigationItems = [
//     { icon: <StarIcon size={18} />, label: "Feed" },
//     { icon: <HeartIcon size={18} />, label: "Matches" },
//     { icon: <TvIcon size={18} />, label: "Live Rooms" },
//     { icon: <UsersIcon size={18} />, label: "Kink Circles" },
//     { icon: <CrownIcon size={18} />, label: "Subscription" },
//     { icon: <BookmarkIcon size={18} />, label: "Saved" },
//     { icon: <MoreHorizontalIcon size={18} />, label: "More" },
//   ];

//   // Trending kinks data
//   const trendingKinks = [
//     "#FemmeFriday",
//     "#DaddyCulture",
//     "#SissyFashion",
//     "#BDSMtalk",
//     "#TransPride",
//     "#Roleplay",
//   ];

//   return (
//     <Card className="hidden lg:block w-[254px] h-[895px] ml-6 xl:ml-24 mt-10 lg:mt-[107px] bg-[#faf7ff] rounded-lg overflow-hidden shadow-[1px_1px_26.3px_#e7e2ec80]">
//       <CardContent className="p-0">
//         {/* User Profile Section */}
//         <div className="flex items-center px-10 pt-[30px]">
//           <div className="w-[61px] h-14 border border-solid border-[#6c3b9f] bg-[url(https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop)] rounded-full bg-cover bg-center" />
//           <div className="ml-3">
//             <div className="font-medium text-black text-xl font-['Poppins',sans-serif]">
//               William Sal
//             </div>
//             <div className="font-medium text-[#818181] text-base font-['Poppins',sans-serif] mt-[-10px]">
//               @loverboi
//             </div>
//           </div>
//         </div>

//         {/* Navigation Menu */}
//         <div className="flex flex-col mt-[14px] px-10">
//           {navigationItems.map((item, index) => (
//             <div
//               key={index}
//               className="flex items-center py-2.5 cursor-pointer hover:bg-[#f0e9ff] rounded-md transition-colors"
//             >
//               <span className="mr-2.5 text-[#6c3b9f]">{item.icon}</span>
//               <span className="font-['Poppins',sans-serif] font-normal text-black text-lg">
//                 {item.label}
//               </span>
//             </div>
//           ))}
//         </div>

//         {/* Separator */}
//         <Separator className="mx-[25px] my-4 bg-gray-200" />

//         {/* Trending Kinks Section */}
//         <div className="px-[30px]">
//           <div className="font-['Poppins',sans-serif] font-medium text-black text-base mb-2.5">
//             Trending Kinks
//           </div>
//           <div className="flex flex-col gap-3">
//             {trendingKinks.map((kink, index) => (
//               <div
//                 key={index}
//                 className="font-['Poppins',sans-serif] font-normal text-[#4f4f4f] text-sm cursor-pointer hover:text-[#6c3b9f] transition-colors"
//               >
//                 {kink}
//               </div>
//             ))}
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };


import {
  BookmarkIcon,
  CrownIcon,
  HeartIcon,
  MoreHorizontalIcon,
  StarIcon,
  TvIcon,
  UsersIcon,
} from "lucide-react";
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const LeftNavigationSection = (): JSX.Element => {
  const pathname = usePathname();

  const navigationItems = [
    { icon: <StarIcon size={18} />, label: "Feed", href: "/" },
    { icon: <HeartIcon size={18} />, label: "Matches", href: "/matches" },
    { icon: <TvIcon size={18} />, label: "Live Rooms", href: "/live-rooms" },
    { icon: <UsersIcon size={18} />, label: "Kink Circles", href: "/kink-circles" },
    { icon: <CrownIcon size={18} />, label: "Subscription", href: "/subscription" },
    { icon: <BookmarkIcon size={18} />, label: "Saved", href: "/saved" },
    { icon: <MoreHorizontalIcon size={18} />, label: "More", href: "/" },
  ];

  const trendingKinks = [
    "#FemmeFriday",
    "#DaddyCulture",
    "#SissyFashion",
    "#BDSMtalk",
    "#TransPride",
    "#Roleplay",
  ];



  return (
    <div className="relative -top-11 -left-9">
      <Card className="hidden lg:block w-[254px] h-[895px] ml-6 xl:ml-24 mt-10 lg:mt-[107px] bg-[#faf7ff] rounded-lg overflow-hidden shadow-[1px_1px_26.3px_#e7e2ec80]">
        <CardContent className="p-0">
          {/* User Profile Section */}
          <div className="flex items-center px-10 pt-[30px]">
            <div className="w-[61px] h-14 border border-solid border-[#6c3b9f] bg-[url(https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop)] rounded-full bg-cover bg-center" />
            <div className="ml-3">
              <div className="font-medium text-black text-xl font-['Poppins',sans-serif]">
                William Sal
              </div>
              <div className="font-medium text-[#818181] text-base font-['Poppins',sans-serif] mt-[-10px]">
                @loverboi
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="flex flex-col mt-[14px] px-10">
            {navigationItems.map((item, index) => (
              <Link key={index} href={item.href}>
                <div
                  className={`flex items-center py-2.5 cursor-pointer hover:bg-[#f0e9ff] rounded-md transition-colors ${
                    pathname === item.href ? "bg-[#f0e9ff]" : ""
                  }`}
                >
                  <span className="mr-2.5 text-[#6c3b9f]">{item.icon}</span>
                  <span className="font-['Poppins',sans-serif] font-normal text-black text-lg">
                    {item.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Separator */}
          <Separator className="mx-[25px] my-4 bg-gray-200" />

          {/* Trending Kinks Section */}
          <div className="px-[30px]">
            <div className="font-['Poppins',sans-serif] font-medium text-black text-base mb-2.5">
              Trending Kinks
            </div>
            <div className="flex flex-col gap-3">
              {trendingKinks.map((kink, index) => (
                <div
                  key={index}
                  className="font-['Poppins',sans-serif] font-normal text-[#4f4f4f] text-sm cursor-pointer hover:text-[#6c3b9f] transition-colors"
                >
                  {kink}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
