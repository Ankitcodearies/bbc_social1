// import { UserPlusIcon, CalendarIcon, ClockIcon, MapPinIcon } from "lucide-react";
// import React from "react";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";

// export const RightSidebarSection = (): JSX.Element => {
//   // Top Teasers data
//   const topTeasers = [
//     {
//       name: "Victoria Secret",
//       mutualFriends: "12 mutual friends",
//       avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       name: "SinOnSkin",
//       mutualFriends: "12 mutual friends",
//       avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       name: "Satin Desire",
//       mutualFriends: "12 mutual friends",
//       avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       name: "Unholy Flirt",
//       mutualFriends: "12 mutual friends",
//       avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//   ];

//   // Hot & Near data
//   const hotAndNear = [
//     {
//       name: "Sugar Daddy",
//       distance: "600m away",
//       avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       name: "LickmeLater",
//       distance: "1.4kms away",
//       avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       name: "Red Devil",
//       distance: "3.2kms away",
//       avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       name: "SirPlease",
//       distance: "5.0kms away",
//       avatar: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//   ];

//   // Flirt Back data
//   const flirtBack = [
//     {
//       username: "@BabyDoll",
//       message: "sent you a heart ❤️",
//       avatar: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       username: "@BoyNextDoor",
//       message: "sent you a wink 😉",
//       avatar: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       username: "@Labubu",
//       message: "viewed your profile 👀",
//       avatar: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//   ];

//   return (
//     <Card className="hidden xl:block w-full max-w-[254px] bg-[#faf7ff] rounded-lg overflow-hidden shadow-[1px_1px_26.3px_#e7e2ecb2] mr-6 xl:mr-24 mt-8 lg:mt-[107px]">
//       {/* Top Teasers Section */}
//       <div className="p-6 space-y-2.5">
//         <div className="flex items-center justify-between">
//           <h3 className="font-medium text-lg font-['Poppins',sans-serif]">
//             Top Teasers
//           </h3>
//           <span className="text-[#6c3b9f] text-[10px] font-['Poppins',sans-serif] cursor-pointer hover:underline">
//             See All
//           </span>
//         </div>

//         <div className="space-y-2.5">
//           {topTeasers.map((teaser, index) => (
//             <div
//               key={`teaser-${index}`}
//               className="flex items-center justify-between"
//             >
//               <div className="flex items-center gap-2.5">
//                 <Avatar className="w-[38px] h-[39px] rounded-full">
//                   <AvatarImage
//                     src={teaser.avatar}
//                     className="bg-cover bg-center"
//                   />
//                 </Avatar>
//                 <div className="flex flex-col">
//                   <span className="font-medium text-sm font-['Poppins',sans-serif]">
//                     {teaser.name}
//                   </span>
//                   <span className="text-[#818181] text-[10px] font-medium font-['Poppins',sans-serif]">
//                     {teaser.mutualFriends}
//                   </span>
//                 </div>
//               </div>
//               <UserPlusIcon className="w-5 h-5 text-[#6c3b9f] cursor-pointer hover:text-[#9c5cb1] transition-colors" />
//             </div>
//           ))}
//         </div>
//       </div>

//       <Separator className="mx-6" />

//       {/* Upcoming Events Section */}
//       <div className="px-6 pt-3">
//         <div className="flex items-center justify-between">
//           <h3 className="font-medium text-lg font-['Poppins',sans-serif]">
//             Upcoming Events
//           </h3>
//           <span className="text-[#6c3b9f] text-[10px] font-['Poppins',sans-serif] cursor-pointer hover:underline">
//             See All
//           </span>
//         </div>

//         <div className="mt-5 space-y-6">
//           {/* First Event */}
//           <div className="space-y-2">
//             <div className="w-full h-[111px] rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
//               <span className="text-white font-bold text-lg">Pride Karaoke</span>
//             </div>
//             <div>
//               <h4 className="font-medium text-sm font-['Poppins',sans-serif] pt-2">
//                 Pride Karaoke Night
//               </h4>
//               <div className="space-y-0">
//                 <div className="flex items-center gap-1.5 py-1">
//                   <CalendarIcon className="w-3 h-3 text-[#818181]" />
//                   <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">
//                     Jul 20, 2025
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-1.5 py-1">
//                   <ClockIcon className="w-3 h-3 text-[#818181]" />
//                   <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">
//                     8.00 PM
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-1.5 py-1">
//                   <MapPinIcon className="w-3 h-3 text-[#818181]" />
//                   <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">
//                     London, UK
//                   </span>
//                 </div>
//               </div>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-[#818181] text-[10px] font-['Poppins',sans-serif]">
//                 212 attending
//               </span>
//               <Button className="h-6 w-20 bg-[#6c3b9f] hover:bg-[#9c5cb1] rounded text-[9px]">
//                 <span className="font-semibold text-[#f6eeff] font-['Poppins',sans-serif]">
//                   Interested
//                 </span>
//               </Button>
//             </div>
//           </div>

//           <Separator className="w-[75px] mx-auto" />

//           {/* Second Event */}
//           <div className="space-y-2">
//             <div className="w-full h-[111px] rounded-md bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
//               <span className="text-white font-bold text-lg">Game Night</span>
//             </div>
//             <div>
//               <div className="pt-2">
//                 <h4 className="font-medium text-sm font-['Poppins',sans-serif]">
//                   Game Night
//                 </h4>
//               </div>
//               <div className="space-y-0">
//                 <div className="flex items-center gap-1.5 py-1">
//                   <CalendarIcon className="w-3 h-3 text-[#818181]" />
//                   <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">
//                     Jul 28, 2025
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-1.5 py-1">
//                   <ClockIcon className="w-3 h-3 text-[#818181]" />
//                   <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">
//                     9.00 PM
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-1.5 py-1">
//                   <MapPinIcon className="w-3 h-3 text-[#818181]" />
//                   <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">
//                     London, UK
//                   </span>
//                 </div>
//               </div>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-[#818181] text-[10px] font-['Poppins',sans-serif]">
//                 98 attending
//               </span>
//               <Button className="h-6 w-20 bg-[#6c3b9f] hover:bg-[#9c5cb1] rounded text-[9px]">
//                 <span className="font-semibold text-[#f6eeff] font-['Poppins',sans-serif]">
//                   Interested
//                 </span>
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <Separator className="mx-6 my-6" />

//       {/* Hot & Near Section */}
//       <div className="px-6">
//         <div className="flex items-center justify-between">
//           <h3 className="font-medium text-lg font-['Poppins',sans-serif]">
//             Hot &amp; Near
//           </h3>
//           <span className="text-[#6c3b9f] text-[10px] font-['Poppins',sans-serif] cursor-pointer hover:underline">
//             See All
//           </span>
//         </div>

//         <div className="mt-2.5 space-y-2.5">
//           {hotAndNear.map((person, index) => (
//             <div
//               key={`near-${index}`}
//               className="flex items-center justify-between"
//             >
//               <div className="flex items-center gap-2.5">
//                 <Avatar className="w-[38px] h-[39px] rounded-full">
//                   <AvatarImage
//                     src={person.avatar}
//                     className="bg-cover bg-center"
//                   />
//                 </Avatar>
//                 <div className="flex flex-col">
//                   <span className="font-medium text-sm font-['Poppins',sans-serif]">
//                     {person.name}
//                   </span>
//                   <span className="text-[#818181] text-[10px] font-medium font-['Poppins',sans-serif]">
//                     {person.distance}
//                   </span>
//                 </div>
//               </div>
//               <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
//                 <span className="text-white text-xs">🔥</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <Separator className="mx-6 my-6" />

//       {/* Flirt Back Section */}
//       <div className="px-6 pb-6">
//         <div className="flex items-center justify-between">
//           <h3 className="font-medium text-lg font-['Poppins',sans-serif]">
//             Flirt Back
//           </h3>
//           <span className="text-[#6c3b9f] text-[10px] font-['Poppins',sans-serif] cursor-pointer hover:underline">
//             See All
//           </span>
//         </div>

//         <div className="mt-2.5 space-y-5">
//           {flirtBack.map((flirt, index) => (
//             <div key={`flirt-${index}`} className="space-y-1">
//               <div className="flex items-center gap-1">
//                 <Avatar className="w-[38px] h-[38px]">
//                   <AvatarImage src={flirt.avatar} />
//                 </Avatar>
//                 <div className="p-2.5">
//                   <div className="text-xs font-['Poppins',sans-serif] relative">
//                     <span className="font-medium text-black">
//                       {flirt.username}{" "}
//                     </span>
//                     <span className="text-[#818181] text-[10px]">
//                       {flirt.message}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <Button className="w-full h-[27px] rounded-md bg-gradient-to-r from-[#6c3b9f] to-[#9c5cb1] hover:from-[#5a2f85] hover:to-[#8a4a9f]">
//                 <span className="font-semibold text-xs text-[#f6eeff] font-['Poppins',sans-serif]">
//                   Flirt Back
//                 </span>
//               </Button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </Card>
//   );
// };



import { UserPlusIcon, CalendarIcon, ClockIcon, MapPinIcon } from "lucide-react";
import React from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const RightSidebarSection = (): JSX.Element => {
  const topTeasers = [
    {
      name: "Victoria Secret",
      mutualFriends: "12 mutual friends",
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      name: "SinOnSkin",
      mutualFriends: "12 mutual friends",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      name: "Satin Desire",
      mutualFriends: "12 mutual friends",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      name: "Unholy Flirt",
      mutualFriends: "12 mutual friends",
      avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
  ];

  const hotAndNear = [
    {
      name: "Sugar Daddy",
      distance: "600m away",
      avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      name: "LickmeLater",
      distance: "1.4kms away",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      name: "Red Devil",
      distance: "3.2kms away",
      avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      name: "SirPlease",
      distance: "5.0kms away",
      avatar: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
  ];

  const flirtBack = [
    {
      username: "@BabyDoll",
      message: "sent you a heart ❤️",
      avatar: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      username: "@BoyNextDoor",
      message: "sent you a wink 😉",
      avatar: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      username: "@Labubu",
      message: "viewed your profile 👀",
      avatar: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
  ];

  return (
    <div className="relative xl:-top-10 xl:ml-10">
      <Card className="hidden xl:block w-full max-w-[254px] bg-[#faf7ff] rounded-lg overflow-hidden shadow-[1px_1px_26.3px_#e7e2ecb2] mr-6 xl:mr-24 mt-8 lg:mt-[107px]">
        {/* Top Teasers Section */}
        <div className="p-6 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-lg font-['Poppins',sans-serif]">
              Top Teasers
            </h3>
            <span className="text-[#6c3b9f] text-[10px] font-['Poppins',sans-serif] cursor-pointer hover:underline">
              See All
            </span>
          </div>

          <div className="space-y-2.5">
            {topTeasers.map((teaser, index) => (
              <div key={`teaser-${index}`} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Avatar className="w-[38px] h-[39px] rounded-full">
                    <AvatarImage src={teaser.avatar} className="bg-cover bg-center" />
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm font-['Poppins',sans-serif]">{teaser.name}</span>
                    <span className="text-[#818181] text-[10px] font-medium font-['Poppins',sans-serif]">{teaser.mutualFriends}</span>
                  </div>
                </div>
                <UserPlusIcon className="w-5 h-5 text-[#6c3b9f] cursor-pointer hover:text-[#9c5cb1] transition-colors" />
              </div>
            ))}
          </div>
        </div>

        <Separator className="mx-6" />

        {/* Upcoming Events Section */}
        <div className="px-6 pt-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-lg font-['Poppins',sans-serif]">Upcoming Events</h3>
            <span className="text-[#6c3b9f] text-[10px] font-['Poppins',sans-serif] cursor-pointer hover:underline">
              See All
            </span>
          </div>

          <div className="mt-5 space-y-6">
            {/* First Event */}
            <div className="space-y-2">
              <div className="w-full h-[111px] rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">Pride Karaoke</span>
              </div>
              <div>
                <h4 className="font-medium text-sm font-['Poppins',sans-serif] pt-2">Pride Karaoke Night</h4>
                <div className="space-y-0">
                  <div className="flex items-center gap-1.5 py-1">
                    <CalendarIcon className="w-3 h-3 text-[#818181]" />
                    <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">Jul 20, 2025</span>
                  </div>
                  <div className="flex items-center gap-1.5 py-1">
                    <ClockIcon className="w-3 h-3 text-[#818181]" />
                    <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">8.00 PM</span>
                  </div>
                  <div className="flex items-center gap-1.5 py-1">
                    <MapPinIcon className="w-3 h-3 text-[#818181]" />
                    <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">London, UK</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#818181] text-[10px] font-['Poppins',sans-serif]">212 attending</span>
                <Button className="h-6 w-20 bg-[#6c3b9f] hover:bg-[#9c5cb1] rounded text-[9px]">
                  <span className="font-semibold text-[#f6eeff] font-['Poppins',sans-serif]">Interested</span>
                </Button>
              </div>
            </div>

            <Separator className="w-[75px] mx-auto" />

            {/* Second Event */}
            <div className="space-y-2">
              <div className="w-full h-[111px] rounded-md bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">Game Night</span>
              </div>
              <div className="pt-2">
                <h4 className="font-medium text-sm font-['Poppins',sans-serif]">Game Night</h4>
              </div>
              <div className="space-y-0">
                <div className="flex items-center gap-1.5 py-1">
                  <CalendarIcon className="w-3 h-3 text-[#818181]" />
                  <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">Jul 28, 2025</span>
                </div>
                <div className="flex items-center gap-1.5 py-1">
                  <ClockIcon className="w-3 h-3 text-[#818181]" />
                  <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">9.00 PM</span>
                </div>
                <div className="flex items-center gap-1.5 py-1">
                  <MapPinIcon className="w-3 h-3 text-[#818181]" />
                  <span className="text-[#818181] text-xs font-['Poppins',sans-serif]">London, UK</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#818181] text-[10px] font-['Poppins',sans-serif]">98 attending</span>
                <Button className="h-6 w-20 bg-[#6c3b9f] hover:bg-[#9c5cb1] rounded text-[9px]">
                  <span className="font-semibold text-[#f6eeff] font-['Poppins',sans-serif]">Interested</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="mx-6 my-6" />

        {/* Hot & Near Section */}
        <div className="px-6">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-lg font-['Poppins',sans-serif]">Hot & Near</h3>
            <span className="text-[#6c3b9f] text-[10px] font-['Poppins',sans-serif] cursor-pointer hover:underline">See All</span>
          </div>

          <div className="mt-2.5 space-y-2.5">
            {hotAndNear.map((person, index) => (
              <div key={`near-${index}`} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Avatar className="w-[38px] h-[39px] rounded-full">
                    <AvatarImage src={person.avatar} className="bg-cover bg-center" />
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm font-['Poppins',sans-serif]">{person.name}</span>
                    <span className="text-[#818181] text-[10px] font-medium font-['Poppins',sans-serif]">{person.distance}</span>
                  </div>
                </div>
                <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🔥</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator className="mx-6 my-6" />

        {/* Flirt Back Section */}
        <div className="px-6 pb-6">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-lg font-['Poppins',sans-serif]">Flirt Back</h3>
            <span className="text-[#6c3b9f] text-[10px] font-['Poppins',sans-serif] cursor-pointer hover:underline">See All</span>
          </div>

          <div className="mt-2.5 space-y-5">
            {flirtBack.map((flirt, index) => (
              <div key={`flirt-${index}`} className="space-y-1">
                <div className="flex items-center gap-1">
                  <Avatar className="w-[38px] h-[38px]">
                    <AvatarImage src={flirt.avatar} />
                  </Avatar>
                  <div className="p-2.5">
                    <div className="text-xs font-['Poppins',sans-serif] relative">
                      <span className="font-medium text-black">{flirt.username} </span>
                      <span className="text-[#818181] text-[10px]">{flirt.message}</span>
                    </div>
                  </div>
                </div>
                <Button className="w-full h-[27px] rounded-md bg-gradient-to-r from-[#6c3b9f] to-[#9c5cb1] hover:from-[#5a2f85] hover:to-[#8a4a9f]">
                  <span className="font-semibold text-xs text-[#f6eeff] font-['Poppins',sans-serif]">Flirt Back</span>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};





