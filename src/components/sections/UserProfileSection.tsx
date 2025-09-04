



// "use client";

// import React from "react";
// import { ChevronRightIcon, PhoneIcon, VideoIcon, PinIcon } from "lucide-react";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// export const UserProfileSection = (): JSX.Element => {
//   const contactFields = [
//     { label: "Mobile Number", value: "+1 7604952340" },
//     { label: "Email Address", value: "Hellobaby@gmail.com" },
//   ];

//   const mediaItems = [
//     { className: "rounded-[6px_0px_0px_0px]", src: "https://picsum.photos/79/63?random=1" },
//     { className: "", src: "https://picsum.photos/79/63?random=2" },
//     { className: "rounded-[0px_6px_0px_0px]", src: "https://picsum.photos/79/63?random=3" },
//     { className: "rounded-[0px_0px_0px_6px]", src: "https://picsum.photos/79/63?random=4" },
//     { className: "", src: "https://picsum.photos/79/63?random=5" },
//     { className: "rounded-[0px_0px_6px_0px]", src: "https://picsum.photos/79/63?random=6" },
//   ];

//   const tabItems = [
//     { value: "media", label: "Media", active: true },
//     { value: "audio", label: "Audio", active: false },
//     { value: "video", label: "Video", active: false },
//     { value: "links", label: "Links", active: false },
//   ];

//   return (
//     <Card className="w-[90%] h-[90%] bg-[#faf7ff] rounded-lg overflow-hidden relative mx-auto">
//       <CardContent className="p-0">
//         <div className="flex flex-col items-center pt-9 px-6">
//           <Avatar className="w-[107px] h-[107px] mb-2">
//             <AvatarImage src={`https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 90)}.jpg`} alt="Profile" />
//             <AvatarFallback>U</AvatarFallback>
//           </Avatar>

//           <h2 className="[font-family:'Poppins',Helvetica] font-medium text-black text-2xl tracking-[0] leading-[normal] mb-1">David WIck</h2>

//           <p className="text-lg [font-family:'Poppins',Helvetica] font-normal text-[#818181] tracking-[0] leading-[normal] mb-9">@HelloBaby</p>

//           <div className="flex items-center gap-3 mb-11">
//             <Button className="inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-[#3cbd93] rounded h-auto hover:bg-[#3cbd93]/90">
//               <PhoneIcon className="w-3 h-3" />
//               <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#f6eeff] text-xs">Call</span>
//             </Button>

//             <Button className="inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-[#5dafee] rounded h-auto hover:bg-[#5dafee]/90">
//               <VideoIcon className="w-3 h-3" />
//               <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#f6eeff] text-xs">Video Chat</span>
//             </Button>

//             <Button variant="ghost" size="icon" className="h-auto p-0">
//               <PinIcon className="h-6 w-6 text-gray-600" />
//             </Button>
//           </div>

//           <div className="w-full space-y-4 mb-8">
//             {contactFields.map((field, index) => (
//               <div key={index} className="relative">
//                 <Card className="bg-[linear-gradient(0deg,rgba(246,238,255,1)_0%,rgba(246,238,255,1)_100%),linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_100%)] border-0 rounded-md">
//                   <CardContent className="flex flex-col gap-0.5 px-2.5 py-2">
//                     <div className="[font-family:'Poppins',Helvetica] font-normal text-[#818181] text-[10px]">{field.label}</div>
//                     <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm">{field.value}</div>
//                   </CardContent>
//                 </Card>
//                 {index === 0 && <img className="w-[205px] h-px object-cover absolute top-[54px] left-0" alt="Line" src="/line-4.svg" />}
//               </div>
//             ))}
//           </div>

//           <div className="w-full">
//             <div className="flex items-center justify-between p-2.5 mb-4">
//               <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg">Shared Media</h3>
//               <ChevronRightIcon className="w-[18px] h-[18px]" />
//             </div>

//             <Tabs defaultValue="media" className="w-full">
//               <div className="grid w-full grid-cols-4 bg-transparent h-auto p-0 mb-6">
//                 {tabItems.map((tab) => (
//                   <TabsTrigger key={tab.value} value={tab.value} className={`flex flex-col items-center justify-center gap-2.5 p-2.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none ${tab.active ? "border-b border-[#6c3b9f] text-black [font-family:'Poppins',Helvetica] font-medium text-xs" : "text-[#898989] [font-family:'Poppins',Helvetica] font-normal text-xs"}`}>
//                     {tab.label}
//                   </TabsTrigger>
//                 ))}
//               </div>

//               {["media", "audio", "video", "links"].map((tab) => (
//                 <TabsContent key={tab} value={tab} className="mt-0">
//                   <div className="grid grid-cols-3 gap-0">
//                     {mediaItems.map((item, index) => (
//                       <img key={index} src={item.src} alt={`${tab}-${index}`} className={`w-[79px] h-[63px] object-cover ${item.className}`} />
//                     ))}
//                   </div>
//                 </TabsContent>
//               ))}
//             </Tabs>
//           </div>

//           <img className="w-[75px] h-px object-cover mt-8" alt="Line" src="/line-2.svg" />
//         </div>
//       </CardContent>
//     </Card>
//   );
// };


// components/sections/UserProfileSection.tsx
"use client";

import React from "react";
import { ChevronRightIcon, PhoneIcon, VideoIcon, PinIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const UserProfileSection = (): JSX.Element => {
  const contactFields = [
    { label: "Mobile Number", value: "+1 7604952340" },
    { label: "Email Address", value: "Hellobaby@gmail.com" },
  ];

  const mediaItems = [
    { className: "rounded-[6px_0px_0px_0px]", src: "https://picsum.photos/79/63?random=1" },
    { className: "", src: "https://picsum.photos/79/63?random=2" },
    { className: "rounded-[0px_6px_0px_0px]", src: "https://picsum.photos/79/63?random=3" },
    { className: "rounded-[0px_0px_0px_6px]", src: "https://picsum.photos/79/63?random=4" },
    { className: "", src: "https://picsum.photos/79/63?random=5" },
    { className: "rounded-[0px_0px_6px_0px]", src: "https://picsum.photos/79/63?random=6" },
  ];

  const tabItems = [
    { value: "media", label: "Media", active: true },
    { value: "audio", label: "Audio", active: false },
    { value: "video", label: "Video", active: false },
    { value: "links", label: "Links", active: false },
  ];

  return (
    <Card className="w-[90%] h-[90%] bg-[#faf7ff] rounded-lg overflow-hidden relative mx-auto">
      <CardContent className="p-0">
        <div className="flex flex-col items-center pt-9 px-6">
          <Avatar className="w-[107px] h-[107px] mb-2">
            <AvatarImage src={`https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 90)}.jpg`} alt="Profile" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>

          <h2 className="[font-family:'Poppins',Helvetica] font-medium text-black text-2xl tracking-[0] leading-[normal] mb-1">David WIck</h2>

          <p className="text-lg [font-family:'Poppins',Helvetica] font-normal text-[#818181] tracking-[0] leading-[normal] mb-9">@HelloBaby</p>

          <div className="flex items-center gap-3 mb-11">
            <Button className="inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-[#3cbd93] rounded h-auto hover:bg-[#3cbd93]/90">
              <PhoneIcon className="w-3 h-3" />
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#f6eeff] text-xs">Call</span>
            </Button>

            <Button className="inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-[#5dafee] rounded h-auto hover:bg-[#5dafee]/90">
              <VideoIcon className="w-3 h-3" />
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#f6eeff] text-xs">Video Chat</span>
            </Button>

            <Button variant="ghost" size="icon" className="h-auto p-0">
              <PinIcon className="h-6 w-6 text-gray-600" />
            </Button>
          </div>

          <div className="w-full space-y-4 mb-8">
            {contactFields.map((field, index) => (
              <div key={index} className="relative">
                <Card className="bg-[linear-gradient(0deg,rgba(246,238,255,1)_0%,rgba(246,238,255,1)_100%),linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_100%)] border-0 rounded-md">
                  <CardContent className="flex flex-col gap-0.5 px-2.5 py-2">
                    <div className="[font-family:'Poppins',Helvetica] font-normal text-[#818181] text-[10px]">{field.label}</div>
                    <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm">{field.value}</div>
                  </CardContent>
                </Card>
                {index === 0 && <img className="w-[205px] h-px object-cover absolute top-[54px] left-0" alt="Line" src="/line-4.svg" />}
              </div>
            ))}
          </div>

          <div className="w-full">
            <div className="flex items-center justify-between p-2.5 mb-4">
              <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg">Shared Media</h3>
              <ChevronRightIcon className="w-[18px] h-[18px]" />
            </div>

            <Tabs defaultValue="media" className="w-full">
              {/* ✅ Use TabsList so TabsTrigger gets the RovingFocusGroup context */}
              <TabsList className="grid w-full grid-cols-4 bg-transparent h-auto p-0 mb-6">
                {tabItems.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className={`flex flex-col items-center justify-center gap-2.5 p-2.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none ${
                      tab.active
                        ? "border-b border-[#6c3b9f] text-black [font-family:'Poppins',Helvetica] font-medium text-xs"
                        : "text-[#898989] [font-family:'Poppins',Helvetica] font-normal text-xs"
                    }`}
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {["media", "audio", "video", "links"].map((tab) => (
                <TabsContent key={tab} value={tab} className="mt-0">
                  <div className="grid grid-cols-3 gap-0">
                    {mediaItems.map((item, index) => (
                      <img key={index} src={item.src} alt={`${tab}-${index}`} className={`w-[79px] h-[63px] object-cover ${item.className}`} />
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          <img className="w-[75px] h-px object-cover mt-8" alt="Line" src="/line-2.svg" />
        </div>
      </CardContent>
    </Card>
  );
};
