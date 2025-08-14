// import React from "react";
// import {
//   Avatar,
//   AvatarFallback,
//   AvatarImage,
// } from "../../../components/ui/avatar"
// import { Card } from "../../../components/ui/card";
// import { FooterSection } from "../../sections/FooterSection"
// import { LeftNavigationSection } from "../../sections/LeftNavigationSection";
// import { MainContentSection } from "../../sections/MainContentSection";
// import { NavigationBarSection } from "../../sections/NavigationBarSection";
// import { RightSidebarSection } from "../../sections/RightSidebarSection";
// import { StoryHighlightsSection } from "../../sections/StoryHighlightsSection";

// export const Home = (): JSX.Element => {
//   return (
//     <div className="bg-white flex flex-col items-center w-full min-h-screen">
//       <div className="bg-white w-full max-w-[1440px] relative">
//         {/* Background gradients */}
//         <div className="absolute w-full h-full top-0 left-0 pointer-events-none">
//           <div className="relative w-full h-full">
//             <div className="absolute w-[537px] h-[1825px] top-[61px] left-0 rounded-[268.71px/912.66px] blur-[250px] bg-[linear-gradient(231deg,rgba(249,74,140,0.1)_0%,rgba(125,30,225,0.1)_100%)]" />
//             <div className="absolute w-[370px] h-[1777px] top-[2990px] left-[1070px] rounded-[185px/888.43px] blur-[250px] bg-[linear-gradient(231deg,rgba(249,74,140,0.2)_0%,rgba(125,30,225,0.2)_100%)]" />
//           </div>
//         </div>

//         {/* Main layout structure */}
//         <div className="relative w-full">
//           {/* Navigation Bar */}
//           <NavigationBarSection />

//           <div className="flex w-full">
//             {/* Left Navigation */}
//             <LeftNavigationSection />

//             <div className="flex-1 flex flex-col">
//               {/* Story Highlights */}
//               <StoryHighlightsSection />

//               {/* Main Content */}
//               <MainContentSection />
//             </div>

//             {/* Right Sidebar */}
//             <RightSidebarSection />
//           </div>

//           {/* Decorative lines */}
//           <img
//             className="absolute w-[75px] h-px top-[1466px] left-[1187px] object-cover"
//             alt="Line"
//             src="/line-3.svg"
//           />
//           <img
//             className="absolute w-[75px] h-px top-[1571px] left-[1187px] object-cover"
//             alt="Line"
//             src="/line-3.svg"
//           />

//           {/* Footer */}
//           <FooterSection />
//         </div>

//         {/* Messaging widget */}
//         <Card className="fixed w-[340px] h-[63px] bottom-0 right-[27px] rounded-t-md overflow-hidden border-[0.5px] border-solid border-[#d9d9d9] shadow-[2px_2px_32px_1px_#0000001f]">
//           <div className="flex items-center p-4 h-full">
//             <div className="relative mr-4">
//               <Avatar className="w-[33px] h-[33px] border border-solid border-[#f6eeff]">
//                 <AvatarImage src="..//profile-1.png" alt="Profile" />
//                 <AvatarFallback>U</AvatarFallback>
//               </Avatar>
//               <div className="absolute w-3 h-3 bottom-0 right-0 bg-[#0a996a] rounded-md border-2 border-solid border-white" />
//             </div>

//             <span className="font-semibold text-black/60 text-base">
//               Messaging
//             </span>

//             <div className="ml-auto flex gap-5">
//               <img
//                 className="w-3 h-3"
//                 alt="More options"
//                 src="/proicons-more.svg"
//               />
//               <img
//                 className="w-3 h-3"
//                 alt="Compose message"
//                 src="/fluent-compose-24-filled.svg"
//               />
//               <img
//                 className="w-3 h-3"
//                 alt="Minimize"
//                 src="/iconoir-nav-arrow-up.svg"
//               />
//             </div>
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// };


