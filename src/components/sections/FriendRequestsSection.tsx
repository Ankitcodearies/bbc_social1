// import React from "react";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";

// const friendRequests = [
//   {
//     id: 1,
//     name: "HelloBaby",
//     mutualFriends: "12 mutual friends",
//     avatar: "/frame-13-2.svg",
//   },
//   {
//     id: 2,
//     name: "Vikrant Messi",
//     mutualFriends: "2 mutual friends",
//     avatar: "/frame-13-3.svg",
//   },
//   {
//     id: 3,
//     name: "Darlings",
//     mutualFriends: "27 mutual friends",
//     avatar: "/frame-13-15.svg",
//   },
//   {
//     id: 4,
//     name: "NVM",
//     mutualFriends: "1 mutual friend",
//     avatar: "/frame-13-1.svg",
//   },
// ];

// export const FriendRequestsSection = (): JSX.Element => {
//   return (
//     <section className="w-full bg-[#faf7ff] overflow-hidden relative">
//       <header className="flex items-center justify-between p-4">
//         <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg tracking-[0] leading-[normal]">
//           Friend Request (127)
//         </h2>
//         <button className="[font-family:'Poppins',Helvetica] font-normal text-[#6c3b9f] text-xs tracking-[0] leading-[normal]">
//           See All
//         </button>
//       </header>

//       <div className="px-6 pb-6">
//         {friendRequests.map((request, index) => (
//           <div
//             key={request.id}
//             className={`flex items-center justify-between py-4 ${
//               index < friendRequests.length - 1
//                 ? "border-b border-[#c8bedd]"
//                 : ""
//             }`}
//           >
//             <div className="flex items-center gap-4">
//               <Avatar className="w-[58px] h-[58px]">
//                 <AvatarImage src={request.avatar} alt={request.name} />
//                 <AvatarFallback>{request.name.charAt(0)}</AvatarFallback>
//               </Avatar>

//               <div className="flex flex-col">
//                 <h3 className="[font-family:'Poppins',Helvetica] font-medium text-black text-xl tracking-[0] leading-[normal]">
//                   {request.name}
//                 </h3>
//                 <p className="[font-family:'Poppins',Helvetica] font-medium text-[#818181] text-base tracking-[0] leading-[normal]">
//                   {request.mutualFriends}
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <Button
//                 className="h-auto px-3 py-1.5 bg-[#6c3b9f] hover:bg-[#5a3085] rounded"
//                 size="sm"
//               >
//                 <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#f6eeff] text-xs tracking-[0] leading-[normal]">
//                   Accept
//                 </span>
//               </Button>

//               <Button
//                 variant="secondary"
//                 className="h-auto px-3 py-1.5 bg-[#e4e7eb] hover:bg-[#d1d5db] rounded"
//                 size="sm"
//               >
//                 <span className="[font-family:'Poppins',Helvetica] font-semibold text-gray-700 text-xs tracking-[0] leading-[normal]">
//                   Decline
//                 </span>
//               </Button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };


"use client";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const friendRequests = [
  { id: 1, name: "Olivia Brown", mutualFriends: "3 mutual friends", avatar: "https://i.pravatar.cc/150?img=5" },
  { id: 2, name: "Liam Smith", mutualFriends: "5 mutual friends", avatar: "https://i.pravatar.cc/150?img=6" },
  { id: 3, name: "Sophia Turner", mutualFriends: "8 mutual friends", avatar: "https://i.pravatar.cc/150?img=7" },
  { id: 4, name: "Noah Carter", mutualFriends: "4 mutual friends", avatar: "https://i.pravatar.cc/150?img=8" },
  // extra demo items (hidden until See All)
  { id: 5, name: "Emma Wilson", mutualFriends: "11 mutual friends", avatar: "https://i.pravatar.cc/150?img=9" },
  { id: 6, name: "James Miller", mutualFriends: "6 mutual friends", avatar: "https://i.pravatar.cc/150?img=10" },
  { id: 7, name: "Ava Davis", mutualFriends: "2 mutual friends", avatar: "https://i.pravatar.cc/150?img=11" },
  { id: 8, name: "Lucas Johnson", mutualFriends: "9 mutual friends", avatar: "https://i.pravatar.cc/150?img=12" },
  { id: 9, name: "Mia Clark", mutualFriends: "11 mutual friends", avatar: "https://i.pravatar.cc/150?img=25" },
  { id: 10, name: "Benjamin Lewis", mutualFriends: "6 mutual friends", avatar: "https://i.pravatar.cc/150?img=26" },
  { id: 11, name: "Isabella Walker", mutualFriends: "2 mutual friends", avatar: "https://i.pravatar.cc/150?img=27" },
  { id: 12, name: "Henry Hall", mutualFriends: "9 mutual friends", avatar: "https://i.pravatar.cc/150?img=28" },
];


export const FriendRequestsSection = (): JSX.Element => {
  const [showAll, setShowAll] = useState(false);

  // number shown by default (keeps current desktop look)
  const defaultVisible = 4;
  const visibleRequests = showAll ? friendRequests : friendRequests.slice(0, defaultVisible);

  return (
    <section className="w-full bg-[#faf7ff] overflow-hidden relative">
      <header className="flex items-center justify-between p-4">
        <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg tracking-[0] leading-[normal]">
          Friend Request ({friendRequests.length})
        </h2>

        <button
          onClick={() => setShowAll((s) => !s)}
          className="[font-family:'Poppins',Helvetica] font-normal text-[#6c3b9f] text-xs tracking-[0] leading-[normal]"
          aria-expanded={showAll}
          aria-controls="friend-requests-list"
        >
          {showAll ? "Show Less" : "See All"}
        </button>
      </header>

      <div id="friend-requests-list" className="px-6 pb-6">
        {visibleRequests.map((request, index) => (
          <div
            key={request.id}
            className={`flex items-center justify-between py-4 ${index < visibleRequests.length - 1 ? "border-b border-[#c8bedd]" : ""}`}
          >
            <div className="flex items-center gap-4">
              <Avatar className="w-[58px] h-[58px]">
                <AvatarImage src={request.avatar} alt={request.name} />
                <AvatarFallback>{request.name.charAt(0)}</AvatarFallback>
              </Avatar>

              <div className="flex flex-col">
                <h3 className="[font-family:'Poppins',Helvetica] font-medium text-black text-xl tracking-[0] leading-[normal]">
                  {request.name}
                </h3>
                <p className="[font-family:'Poppins',Helvetica] font-medium text-[#818181] text-base tracking-[0] leading-[normal]">
                  {request.mutualFriends}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button className="h-auto px-3 py-1.5 bg-[#6c3b9f] hover:bg-[#5a3085] rounded" size="sm">
                <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#f6eeff] text-xs tracking-[0] leading-[normal]">Accept</span>
              </Button>

              <Button variant="secondary" className="h-auto px-3 py-1.5 bg-[#e4e7eb] hover:bg-[#d1d5db] rounded" size="sm">
                <span className="[font-family:'Poppins',Helvetica] font-semibold text-gray-700 text-xs tracking-[0] leading-[normal]">Decline</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
