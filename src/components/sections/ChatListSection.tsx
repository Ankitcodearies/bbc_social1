// import React, { useState } from "react";
// import {
//   Avatar,
//   AvatarFallback,
//   AvatarImage,
// } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { ScrollArea } from "@/components/ui/scroll-area";

// const tabItems = [
//   { id: "all", label: "All", active: true },
//   { id: "favourite", label: "Favourite", active: false },
//   { id: "online", label: "Online", active: false },
//   { id: "unread", label: "Unread", active: false },
//   { id: "group", label: "Group", active: false },
// ];

// const chatData = [
//   {
//     id: 1,
//     name: "HelloBaby",
//     message: "I miss you too 💕",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=1",
//     isSelected: true,
//   },
//   {
//     id: 2,
//     name: "Sugarsnaps",
//     message: "Nothing much. Super bor...",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=2",
//     isSelected: false,
//   },
//   {
//     id: 3,
//     name: "Blush",
//     message: "You look super cute with it.",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=3",
//     isSelected: false,
//   },
//   {
//     id: 4,
//     name: "Pookie",
//     message: "NM. just vacaying with ba..",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=4",
//     isSelected: false,
//   },
//   {
//     id: 5,
//     name: "Wilson",
//     message: "Sent an image",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=5",
//     isSelected: false,
//   },
//   {
//     id: 6,
//     name: "Nora",
//     message: "What are you wearing rn?",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=6",
//     isSelected: false,
//   },
//   {
//     id: 7,
//     name: "Gaygasm",
//     message: "Netflix and chill?",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=7",
//     isSelected: false,
//   },
//   {
//     id: 8,
//     name: "Rose",
//     message: "Sent a voice message",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=8",
//     isSelected: false,
//   },
//   {
//     id: 9,
//     name: "Velvet",
//     message: "I want to see how you loo..",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=9",
//     isSelected: false,
//   },
//   {
//     id: 10,
//     name: "KinkyKing",
//     message: "Friday, 9pm?",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=10",
//     isSelected: false,
//   },
//   {
//     id: 11,
//     name: "Queen",
//     message: "Sent a video",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=11",
//     isSelected: false,
//   },
//   {
//     id: 12,
//     name: "Dan",
//     message: "Come over, no ones at home",
//     time: "09.25",
//     avatar: "https://picsum.photos/46?random=12",
//     isSelected: false,
//   },
// ];


// export const ChatListSection = (): JSX.Element => {
//   const [activeTab, setActiveTab] = useState("all");
//   const [selectedChat, setSelectedChat] = useState(1);

//   return (
//     <Card className="w-full max-w-[300px] h-[800px] bg-[#faf7ff] rounded-lg shadow-[1px_1px_26.3px_#e7e2ec80] overflow-hidden mx-auto">
//       <CardContent className="p-0 h-full flex flex-col">
//         <nav className="flex items-center gap-0 px-0 pt-3 pb-2">
//           {tabItems.map((tab) => (
//             <Button
//               key={tab.id}
//               variant="ghost"
//               className={`h-auto p-2.5 text-xs [font-family:'Poppins',Helvetica] ${
//                 tab.active
//                   ? "font-medium text-black border-b-2 border-[#6c3b9f] rounded-none"
//                   : "font-normal text-[#898989]"
//               }`}
//               onClick={() => setActiveTab(tab.id)}
//             >
//               {tab.label}
//             </Button>
//           ))}
//         </nav>

//         <div className="px-4 py-4">
//           <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg">
//             Chats
//           </h2>
//         </div>

//         <ScrollArea className="flex-1 px-2">
//           <div className="space-y-2">
//             {chatData.map((chat) => (
//               <div
//                 key={chat.id}
//                 className={`flex items-center px-2 py-2 rounded-xl cursor-pointer transition-colors ${
//                   chat.isSelected ? "bg-[#edddff80]" : "hover:bg-[#edddff40]"
//                 }`}
//                 onClick={() => setSelectedChat(chat.id)}
//               >
//                 <Avatar className="w-[46px] h-[46px] mr-3">
//                   <AvatarImage src={chat.avatar} alt={chat.name} />
//                   <AvatarFallback className="bg-gray-200">
//                     {chat.name.charAt(0)}
//                   </AvatarFallback>
//                 </Avatar>

//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center justify-between">
//                     <h3 className="[font-family:'Poppins',Helvetica] font-medium text-black text-base truncate">
//                       {chat.name}
//                     </h3>
//                     <span className="[font-family:'Poppins',Helvetica] font-normal text-[#818181] text-[10px] ml-2 flex-shrink-0">
//                       {chat.time}
//                     </span>
//                   </div>
//                   <p className="[font-family:'Poppins',Helvetica] font-normal text-[#818181] text-xs truncate mt-1">
//                     {chat.message}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </ScrollArea>
//       </CardContent>
//     </Card>
//   );
// };



// components/sections/ChatListSection.tsx
"use client";

import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

const tabItems = [
  { id: "all", label: "All", active: true },
  { id: "favourite", label: "Favourite", active: false },
  { id: "online", label: "Online", active: false },
  { id: "unread", label: "Unread", active: false },
  { id: "group", label: "Group", active: false },
];

const chatData = [
  { id: 1, name: "HelloBaby", message: "I miss you too 💕", time: "09.25", avatar: "https://picsum.photos/46?random=1", isSelected: true },
  { id: 2, name: "Sugarsnaps", message: "Nothing much. Super bor...", time: "09.25", avatar: "https://picsum.photos/46?random=2", isSelected: false },
  { id: 3, name: "Blush", message: "You look super cute with it.", time: "09.25", avatar: "https://picsum.photos/46?random=3", isSelected: false },
  { id: 4, name: "Pookie", message: "NM. just vacaying with ba..", time: "09.25", avatar: "https://picsum.photos/46?random=4", isSelected: false },
  { id: 5, name: "Wilson", message: "Sent an image", time: "09.25", avatar: "https://picsum.photos/46?random=5", isSelected: false },
  { id: 6, name: "Nora", message: "What are you wearing rn?", time: "09.25", avatar: "https://picsum.photos/46?random=6", isSelected: false },
  { id: 7, name: "Gaygasm", message: "Netflix and chill?", time: "09.25", avatar: "https://picsum.photos/46?random=7", isSelected: false },
  { id: 8, name: "Rose", message: "Sent a voice message", time: "09.25", avatar: "https://picsum.photos/46?random=8", isSelected: false },
  { id: 9, name: "Velvet", message: "I want to see how you loo..", time: "09.25", avatar: "https://picsum.photos/46?random=9", isSelected: false },
  { id: 10, name: "KinkyKing", message: "Friday, 9pm?", time: "09.25", avatar: "https://picsum.photos/46?random=10", isSelected: false },
  { id: 11, name: "Queen", message: "Sent a video", time: "09.25", avatar: "https://picsum.photos/46?random=11", isSelected: false },
  { id: 12, name: "Dan", message: "Come over, no ones at home", time: "09.25", avatar: "https://picsum.photos/46?random=12", isSelected: false },
];

export const ChatListSection = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedChat, setSelectedChat] = useState(1);

  return (
    <Card className="w-full max-w-[300px] h-[800px] bg-[#faf7ff] rounded-lg shadow-[1px_1px_26.3px_#e7e2ec80] overflow-hidden mx-auto">
      <CardContent className="p-0 h-full flex flex-col">
        <nav className="flex items-center gap-0 px-0 pt-3 pb-2">
          {tabItems.map((tab) => (
            <Button
              key={tab.id}
              variant="ghost"
              className={`h-auto p-2.5 text-xs [font-family:'Poppins',Helvetica] ${
                tab.id === activeTab
                  ? "font-medium text-black border-b-2 border-[#6c3b9f] rounded-none"
                  : "font-normal text-[#898989]"
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </nav>

        <div className="px-4 py-4">
          <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg">Chats</h2>
        </div>

        <ScrollArea className="flex-1 px-2">
          <div className="space-y-2">
            {chatData.map((chat) => (
              <div
                key={chat.id}
                className={`flex items-center px-2 py-2 rounded-xl cursor-pointer transition-colors ${
                  chat.id === selectedChat ? "bg-[#edddff80]" : "hover:bg-[#edddff40]"
                }`}
                onClick={() => setSelectedChat(chat.id)}
              >
                <Avatar className="w-[46px] h-[46px] mr-3">
                  <AvatarImage src={chat.avatar} alt={chat.name} />
                  <AvatarFallback className="bg-gray-200">{chat.name.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="[font-family:'Poppins',Helvetica] font-medium text-black text-base truncate">{chat.name}</h3>
                    <span className="[font-family:'Poppins',Helvetica] font-normal text-[#818181] text-[10px] ml-2 flex-shrink-0">{chat.time}</span>
                  </div>
                  <p className="[font-family:'Poppins',Helvetica] font-normal text-[#818181] text-xs truncate mt-1">{chat.message}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
