

// import React from "react";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { MessageDisplaySection } from "./MessageDisplaySection";
// import { Star, Search, MoreHorizontal } from "lucide-react"; // <- Import icons

// export const ChatContainerSection = (): JSX.Element => {
//   return (
//     <Card className="w-full relative">
//       <CardContent className="p-2">
//         {/* Header */}
//         <div className="flex w-full items-center justify-between px-6 py-2">
//           <div className="inline-flex items-center gap-[15px] relative flex-[0_0_auto]">
//             <Avatar className="w-[55px] h-[55px]">
//               <AvatarImage
//                 src={`https://picsum.photos/55?random=${Math.floor(
//                   Math.random() * 100
//                 )}`}
//                 alt="David Wick"
//               />
//               <AvatarFallback>DW</AvatarFallback>
//             </Avatar>

//             <div className="flex flex-col w-[166px] items-start relative">
//               <div className="flex items-center gap-1 relative self-stretch w-full flex-[0_0_auto]">
//                 <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal]">
//                   David Wick
//                 </div>

//                 <div className="relative w-fit text-xs [font-family:'Poppins',Helvetica] font-normal text-[#818181] tracking-[0] leading-[normal]">
//                   @HelloBaby
//                 </div>
//               </div>

//               <div className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#a0a0a0] text-xs tracking-[0] leading-[normal]">
//                 Last seen 2 mins ago
//               </div>
//             </div>
//           </div>

//           {/* Replace image with icons */}
//          <div className="flex gap-0">
//   <Button
//     variant="ghost"
//     size="icon"
//     className="h-auto p-0 hover:bg-transparent focus:bg-transparent"
//   >
//     <Star className="w-3 h-3 text-yellow-400" />
//   </Button>

//   <Button
//     variant="ghost"
//     size="icon"
//     className="h-auto p-0 hover:bg-transparent focus:bg-transparent"
//   >
//     <Search className="w-3 h-3" />
//   </Button>

//   <Button
//     variant="ghost"
//     size="icon"
//     className="h-auto p-0 hover:bg-transparent focus:bg-transparent"
//   >
//     <MoreHorizontal className="w-3 h-3" />
//   </Button>
// </div>

//         </div>

//         {/* Chat Messages */}
//         <div className="mt-2">
//           <MessageDisplaySection />
//         </div>
//       </CardContent>
//     </Card>
//   );
// };


// components/sections/ChatContainerSection.tsx



"use client";

import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageDisplaySection } from "./MessageDisplaySection";
import { Star, Search, MoreHorizontal } from "lucide-react";

export const ChatContainerSection = (): JSX.Element => {
  return (
    <Card className="w-full relative">
      <CardContent className="p-2">
        {/* Header */}
        <div className="flex w-full items-center justify-between px-6 py-2">
          <div className="inline-flex items-center gap-[15px] relative flex-[0_0_auto]">
            <Avatar className="w-[55px] h-[55px]">
              <AvatarImage
                src={`https://picsum.photos/55?random=${Math.floor(Math.random() * 100)}`}
                alt="David Wick"
              />
              <AvatarFallback>DW</AvatarFallback>
            </Avatar>

            <div className="flex flex-col w-[166px] items-start relative">
              <div className="flex items-center gap-1 relative self-stretch w-full flex-[0_0_auto]">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-black text-base tracking-[0] leading-[normal]">
                  David Wick
                </div>

                <div className="relative w-fit text-xs [font-family:'Poppins',Helvetica] font-normal text-[#818181] tracking-[0] leading-[normal]">
                  @HelloBaby
                </div>
              </div>

              <div className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-[#a0a0a0] text-xs tracking-[0] leading-[normal]">
                Last seen 2 mins ago
              </div>
            </div>
          </div>

          {/* Icons */}
          <div className="flex gap-0">
            <Button variant="ghost" size="icon" className="h-auto p-0 hover:bg-transparent focus:bg-transparent">
              <Star className="w-3 h-3 text-yellow-400" />
            </Button>

            <Button variant="ghost" size="icon" className="h-auto p-0 hover:bg-transparent focus:bg-transparent">
              <Search className="w-3 h-3" />
            </Button>

            <Button variant="ghost" size="icon" className="h-auto p-0 hover:bg-transparent focus:bg-transparent">
              <MoreHorizontal className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {/* Keep MessageDisplaySection here if ChatContainerSection is also used alone */}
        <div className="mt-2">
          <MessageDisplaySection />
        </div>
      </CardContent>
    </Card>
  );
};
