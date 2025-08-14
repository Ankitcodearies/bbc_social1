  


// "use client";

// import React, { useState } from "react";

// import { Eye, MoreHorizontal, X } from "lucide-react";
// import {
//   FooterSection,
//   NavigationBarSection,
//   LeftNavigationSection,
//   MobileBottomNavigation
// } from "@/components/sections";

// // LiveRoomSection Component (separate component)
// const LiveRoomSection = ({ selectedRoom, onClose }) => {
//   const chatMessages = [
//     {
//       id: 1,
//       username: "Rapper 007",
//       message: "Lets collab?",
//       avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       id: 2,
//       username: "Gamer",
//       message: "Love the rap bruh 😎",
//       avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       id: 3,
//       username: "Aliceinwonderland",
//       message: "Let me see how you look in person 😉",
//       avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//   ];

//    return (
//     <div className="relative w-full h-[765px] bg-[#faf7ff] rounded overflow-hidden">
//       <div className="relative h-[764px] bg-gradient-to-br from-purple-600 via-pink-500 to-purple-800">
//         {/* Background overlay */}
//         <div className="absolute inset-0 bg-black/20"></div>
        
//         {/* Chat Messages */}
//         {chatMessages.map((chat, index) => (
//           <div
//             key={chat.id}
//             className="absolute w-[90%] md:w-[353px] h-16 left-4 md:left-9"
//             style={{ top: `${462 + (index * 64)}px` }}
//           >
//             <div className="relative h-16 flex items-center">
//               <div className="w-[46px] h-[46px] rounded-full overflow-hidden border-2 border-white/20 flex-shrink-0">
//                 <img 
//                   src={chat.avatar} 
//                   alt={chat.username}
//                   className="w-full h-full object-cover" 
//                 />
//               </div>

//               <div className="flex flex-col ml-3 flex-1 min-w-0">
//                 <div className="font-medium text-[#f6eeff] text-sm truncate">
//                   {chat.username}
//                 </div>
//                 <div className="font-medium text-[#d9d9d9] text-sm mt-1 overflow-hidden">
//                   {chat.message}
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}

//         {/* Top Controls */}
//         <div className="flex items-center gap-3.5 absolute top-9 right-4 md:right-9">
//           <div className="w-6 h-6 bg-red-500 rounded-full animate-pulse flex items-center justify-center">
//             <div className="w-3 h-3 bg-white rounded-full"></div>
//           </div>

//           <div className="flex items-center justify-center gap-1 px-3 py-1 bg-black/30 backdrop-blur-sm rounded-full border border-white/20 text-white">
//             <Eye className="w-3 h-3" />
//             <span className="font-medium text-xs">{selectedRoom?.viewers || 238}</span>
//           </div>

//           <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded-full transition-colors">
//             <Eye className="w-5 h-5" />
//           </button>

//           <button 
//             onClick={onClose}
//             className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded-full transition-colors"
//           >
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         {/* Streamer Info */}
//         <div className="absolute w-full md:w-[358px] h-[76px] top-4 left-4 md:left-9">
//           <div className="flex items-center">
//             <div className="w-[58px] h-[58px] rounded-full overflow-hidden border-2 border-white/30 flex-shrink-0">
//               <img 
//                 src={selectedRoom?.image || "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"}
//                 alt="Sam Wilson"
//                 className="w-full h-full object-cover" 
//               />
//             </div>

//             <div className="ml-3 flex-1 min-w-0">
//               <div className="font-medium text-[#f6eeff] text-xl truncate">
//                 Sam Wilson
//               </div>
//               <div className="font-medium text-[#d9d9d9] text-base mt-1 truncate">
//                 {selectedRoom?.username || "@sugar&spice"}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Controls */}
//         <div className="absolute w-full h-[91px] top-[673px] left-0 bg-black/20 backdrop-blur-sm border-t border-white/20">
//           <div className="flex items-center justify-between h-full px-4 md:px-9">
//             <div className="flex-1">
//               <input 
//                 type="text" 
//                 placeholder="Comment"
//                 className="w-full bg-transparent text-white placeholder-gray-400 font-medium text-lg outline-none"
//               />
//             </div>

//             <div className="flex items-center gap-4 ml-4">
//               <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded-full transition-colors">
//                 <MoreHorizontal className="w-6 h-6" />
//               </button>
              
//               <button className="w-8 h-8 flex items-center justify-center text-red-400 hover:bg-white/20 rounded-full transition-colors">
//                 <Eye className="w-6 h-6" />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Floating Hearts Animation */}
//         <div className="absolute w-[100px] h-[173px] top-[400px] right-4 md:right-[50px] pointer-events-none">
//           <div className="relative w-full h-full">
//             {[...Array(6)].map((_, i) => (
//               <div
//                 key={i}
//                 className="absolute text-red-400 text-2xl animate-bounce"
//                 style={{
//                   left: `${Math.random() * 70}px`,
//                   top: `${Math.random() * 150}px`,
//                   animationDelay: `${i * 0.3}s`,
//                   animationDuration: `${2 + Math.random()}s`,
//                 }}
//               >
//                 ❤️
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };



// export default function LiveRoomsPage() {
// const [selectedRoom, setSelectedRoom] = useState(null);
//   const liveRooms = [
//     {
//       id: 1,
//       image:
//         "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
//       viewers: 238,
//       username: "@Sugar&spice"
//     },
//     {
//       id: 2,
//       image:
//         "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
//       viewers: 238,
//       username: "@Redginger"
//     },
//     {
//       id: 3,
//       image:
//         "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
//       viewers: 238,
//       username: "@monadarling"
//     },
//     {
//       id: 4,
//       image:
//         "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
//       viewers: 238,
//       username: "@labubu"
//     }
//   ];

//   const suggestions = [
//     {
//       id: 1,
//       name: "Your Lucky Penny",
//       username: "@luckyaspenny",
//       avatar:
//         "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//       mainImage:
//         "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
//       isOnline: true
//     },
//     {
//       id: 2,
//       name: "Your Bae",
//       username: "@lovelybae",
//       avatar:
//         "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//       mainImage:
//         "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
//       isOnline: true
//     },
//     {
//       id: 3,
//       name: "SugarDady 💖💰",
//       username: "@sugardaddy",
//       avatar:
//         "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//       mainImage:
//         "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
//       isOnline: true
//     }
//   ];

//   const handleRoomClick = (room) => {
//     setSelectedRoom(room);
//   };

//   const closeModal = () => {
//     setSelectedRoom(null);
//   };

//   return (
//     <div className="bg-white flex flex-col items-center w-full min-h-screen">
//       <div className="bg-white w-full max-w-[1440px] relative">
//         <div className="relative w-full">
//           <NavigationBarSection />

//           <div className="flex w-full min-h-screen">
//             <div className="hidden lg:block">
//               <LeftNavigationSection />
//             </div>

//             <div className="flex-1 flex flex-col w-full">
//               <div className="w-full max-w-[1200px] mx-auto px-4 py-6 pb-20 md:pb-6">
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                   {/* Live Room */}
//                   <div className="lg:col-span-2">
//                     <h1 className="text-2xl font-bold text-gray-800 mb-6">
//                       Live Room
//                     </h1>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                       {liveRooms.map((room) => (
//                          <div
//                           key={room.id}
//                           className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow relative cursor-pointer"
//                           onClick={() => handleRoomClick(room)}
//                         >
//                           <img
//                             src={room.image}
//                             alt={room.username}
//                             className="w-full h-56 object-cover rounded-xl"
//                           />
//                           {/* Viewers */}
//                           <div className="absolute top-3 left-3 bg-black/50 text-white px-2 py-1 rounded-md flex items-center gap-1 text-xs">
//                             <Eye className="w-3 h-3" />
//                             {room.viewers}
//                           </div>
//                           {/* Username */}
//                           <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/40 px-3 py-1 rounded-md text-sm font-medium text-white">
//                             {room.username}
//                           </div>
//                            {/* Hover overlay */}
//                           <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-200 rounded-xl flex items-center justify-center">
//                             <div className="text-white font-semibold text-lg">
//                               Join Live
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Suggestions - updated style */}
//                   <div className="lg:col-span-1 bg-[#FAF7FF] p-4 rounded-lg">
//                     {/* Header */}
//                     <div className="flex justify-between items-center mb-4">
//                       <span className="text-gray-500 font-medium text-[16px]">
//                         Suggestions
//                       </span>
//                       <MoreHorizontal size={16} className="text-gray-400 cursor-pointer" />
//                     </div>

//                     {/* Suggestion cards */}
//                     <div className="flex flex-col gap-3">
//                       {suggestions.map((s) => (
//                         <div
//                           key={s.id}
//                           className="relative w-full h-[111px] rounded-md overflow-hidden"
//                         >
//                           {/* Background */}
//                           <img
//                             src={s.mainImage}
//                             alt={s.name}
//                             className="absolute inset-0 object-cover w-full h-full"
//                           />

//                           {/* Dark overlay */}
//                           <div className="absolute inset-0 bg-black/30" />

//                           {/* FREE badge */}
//                           <div className="absolute top-2 left-2 bg-black/20 text-white text-[8px] px-2 py-1 rounded-[14px]">
//                             FREE
//                           </div>

//                           {/* Avatar */}
//                           <div className="absolute top-[21px] left-[15px]">
//                             <img
//                               src={s.avatar}
//                               alt={s.name}
//                               className="w-[69px] h-[69px] rounded-full border border-[#FAF7FF]"
//                             />
//                             {s.isOnline && (
//                               <span className="absolute bottom-1 right-1 w-3 h-3 bg-[#0B9A6B] border border-[#F6EEFF] rounded-full" />
//                             )}
//                           </div>

//                           {/* Name & handle */}
//                           <div className="absolute top-4 left-[96px]">
//                             <p className="text-white text-[12px] font-medium leading-none">
//                               {s.name}
//                             </p>
//                             <p className="text-white/70 text-[9px] leading-none mt-1">
//                               {s.username}
//                             </p>
//                           </div>

//                           {/* More icon */}
//                           <div className="absolute top-2 right-2">
//                             <MoreHorizontal size={14} className="text-white cursor-pointer" />
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Pagination dots */}
//                     <div className="flex justify-center gap-2 mt-6">
//                       <span className="w-2 h-2 rounded-full bg-[#D9D9D9]" />
//                       <span className="w-2 h-2 rounded-full bg-[#6C3B9F]" />
//                       <span className="w-2 h-2 rounded-full bg-[#D9D9D9]" />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <FooterSection />
//         </div>

//         <MobileBottomNavigation />
//       </div>
//        {/* Modal Overlay */}
//       {selectedRoom && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
//           <div className="relative w-full h-full max-w-4xl max-h-[90vh] mx-4 md:mx-8">
//             {/* Close button */}
//             <button
//               onClick={closeModal}
//               className="absolute top-4 right-4 z-60 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
//             >
//               <X className="w-6 h-6" />
//             </button>
            
//             {/* Live Room Component */}
//             <div className="w-full h-full rounded-lg overflow-hidden">
//               <LiveRoomSection selectedRoom={selectedRoom} onClose={closeModal} />
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
























// "use client";

// import React, { useState, useRef, useEffect, useCallback } from "react";
// import { EyeIcon, AlertTriangle, Gift, Heart, X, Send, Smile, Camera, Mic, Phone } from "lucide-react";
// import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   FooterSection,
//   NavigationBarSection,
//   LeftNavigationSection,
//   MobileBottomNavigation
// } from "@/components/sections";
// // Updated LiveRoomSection (modal content)
// const LiveRoomSection = ({ selectedRoom, onClose }) => {
//   const videoRef = useRef(null);

//   const room = {
//     viewers: selectedRoom?.viewers ?? 238,
//     username: selectedRoom?.username ?? "Sam Wilson",
//     handle: selectedRoom?.handle ?? "@sugar&spice",
//     image: selectedRoom?.image ?? "https://images.pexels.com/photos/7562313/pexels-photo-7562313.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
//   };

//   const chatSeed = [
//     {
//       id: 1,
//       username: "Rapper 007",
//       message: "Lets collab?",
//       avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       id: 2,
//       username: "Gamer",
//       message: "Love the rap bruh 😎",
//       avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//     {
//       id: 3,
//       username: "Aliceinwonderland",
//       message: "Let me see how you look in person 😉",
//       avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//     },
//   ];

//   const videoSrc = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

//   type Particle = { id: number; type: 'heart' | 'gift'; x: number; duration: number };

//   const [particles, setParticles] = useState<Particle[]>([]);
//   const [heartsRunning, setHeartsRunning] = useState(false);
//   const [giftsRunning, setGiftsRunning] = useState(false);
//   const heartsIntervalRef = useRef<NodeJS.Timeout | null>(null);
//   const giftsIntervalRef = useRef<NodeJS.Timeout | null>(null);
//   const particleIdRef = useRef(0);

//   const spawnParticle = useCallback((type: 'heart' | 'gift') => {
//     const id = ++particleIdRef.current;
//     const duration = 1500 + Math.random() * 800;
//     const x = 68 + Math.random() * 28; // percentage from left
//     const p: Particle = { id, type, x, duration };
//     setParticles((prev) => [...prev, p]);
//     setTimeout(() => {
//       setParticles((prev) => prev.filter((pp) => pp.id !== id));
//     }, duration);
//   }, []);

//   useEffect(() => {
//     if (heartsRunning) {
//       if (!heartsIntervalRef.current) {
//         heartsIntervalRef.current = setInterval(() => spawnParticle('heart'), 220);
//       }
//     } else if (heartsIntervalRef.current) {
//       clearInterval(heartsIntervalRef.current);
//       heartsIntervalRef.current = null;
//     }
//     return () => {
//       if (heartsIntervalRef.current) {
//         clearInterval(heartsIntervalRef.current);
//         heartsIntervalRef.current = null;
//       }
//     };
//   }, [heartsRunning, spawnParticle]);

//   useEffect(() => {
//     if (giftsRunning) {
//       if (!giftsIntervalRef.current) {
//         giftsIntervalRef.current = setInterval(() => spawnParticle('gift'), 320);
//       }
//     } else if (giftsIntervalRef.current) {
//       clearInterval(giftsIntervalRef.current);
//       giftsIntervalRef.current = null;
//     }
//     return () => {
//       if (giftsIntervalRef.current) {
//         clearInterval(giftsIntervalRef.current);
//         giftsIntervalRef.current = null;
//       }
//     };
//   }, [giftsRunning, spawnParticle]);

//   useEffect(() => {
//     if (videoRef.current) {
//       videoRef.current.play();
//     }
//   }, []);

//   return (
//     <div className="relative mx-4 h-[85vh] w-full max-w-5xl overflow-hidden rounded-xl ring-1 ring-white/20">
//       <div className="absolute inset-0">
//         <video
//           ref={videoRef}
//           src={videoSrc}
//           autoPlay
//           loop
//           muted
//           playsInline
//           poster={room.image}
//           className="h-full w-full object-cover"
//         />
//       </div>

//       <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent" />

//       <div className="absolute left-6 top-4 flex items-center gap-3">
//         <Avatar className="h-14 w-14 ring-1 ring-white/30">
//           <AvatarImage src={room.image} />
//           <AvatarFallback>SW</AvatarFallback>
//         </Avatar>
//         <div className="flex flex-col">
//           <span className="text-lg font-semibold text-white">{room.username}</span>
//           <span className="text-sm text-white/70">{room.handle}</span>
//         </div>
//       </div>

//       <div className="absolute right-4 top-4 flex items-center gap-2">
//         <span className="mr-1 inline-flex h-2 w-2 animate-pulse rounded-full bg-red-500" />
//         <Badge className="flex items-center gap-1 rounded-full border-white/30 bg-black/10 px-2 py-1 text-white backdrop-blur">
//           <EyeIcon className="h-3 w-3" />
//           <span className="text-[11px] font-medium">{room.viewers}</span>
//         </Badge>
//         <Button
//           variant="ghost"
//           size="icon"
//           className="text-white hover:bg-black/40"
//         >
//           <AlertTriangle className="h-5 w-5" />
//         </Button>
//         <Button
//           variant="ghost"
//           size="icon"
//           onClick={onClose}
//           className="text-white hover:bg-black/40"
//         >
//           <X className="h-5 w-5" />
//         </Button>
//       </div>

//       <div className="absolute bottom-28 left-6 flex w-[360px] flex-col gap-3">
//         {chatSeed.map((chat) => (
//           <div key={chat.id} className="flex items-center gap-3">
//             <Avatar className="h-11 w-11">
//               <AvatarImage src={chat.avatar} />
//               <AvatarFallback>{chat.username.charAt(0)}</AvatarFallback>
//             </Avatar>
//             <div className="min-w-0">
//               <div className="truncate text-sm font-medium text-white">{chat.username}</div>
//               <div className="truncate text-xs text-white/70">{chat.message}</div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />

//       <style jsx>{`
//         @keyframes float-up {
//           0% { transform: translateY(0) scale(0.9); opacity: 1; }
//           100% { transform: translateY(-160px) scale(1.15); opacity: 0; }
//         }
//       `}</style>

//       <div className="pointer-events-none absolute inset-0">
//         {particles.map((p) => (
//           <div
//             key={p.id}
//             className="absolute"
//             style={{
//               left: p.x + '%',
//               bottom: '84px',
//               animation: `float-up ${p.duration}ms ease-out forwards`,
//             }}
//           >
//             {p.type === 'heart' ? (
//               <Heart className="h-6 w-6 text-red-500 fill-current drop-shadow" />
//             ) : (
//               <Gift className="h-6 w-6 text-yellow-400 drop-shadow" />
//             )}
//           </div>
//         ))}
//       </div>

//       <div className="absolute inset-x-0 bottom-0 flex h-20 items-center gap-3 px-6">
//         <div className="flex-1 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20 backdrop-blur">
//           <input
//             type="text"
//             placeholder="Comment"
//             className="w-full bg-transparent text-sm font-medium text-white placeholder:text-white/60 outline-none"
//           />
//         </div>
//         <Button
//           variant="ghost"
//           size="icon"
//           onClick={() => setHeartsRunning((v) => !v)}
//           className={`text-white hover:bg-black/40 ${heartsRunning ? 'animate-pulse' : ''}`}
//         >
//           <Heart className={`h-5 w-5 ${heartsRunning ? 'text-red-500 fill-current' : ''}`} />
//         </Button>
//         <Button
//           variant="ghost"
//           size="icon"
//           onClick={() => setGiftsRunning((v) => !v)}
//           className={`text-white hover:bg-black/40 ${giftsRunning ? 'animate-pulse' : ''}`}
//         >
//           <Gift className={`h-5 w-5 ${giftsRunning ? 'text-yellow-400' : ''}`} />
//         </Button>
//       </div>
//     </div>
//   );
// };


// export default function LiveRoomsPage() {
//   const [selectedRoom, setSelectedRoom] = useState(null);

//   const liveRooms = [
//     {
//       id: 1,
//       image:
//         "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
//       viewers: 238,
//       username: "Sam Wilson",
//       handle: "@Sugar&spice",
//     },
//     {
//       id: 2,
//       image:
//         "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
//       viewers: 238,
//       username: "Red Ginger",
//       handle: "@Redginger",
//     },
//     {
//       id: 3,
//       image:
//         "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
//       viewers: 238,
//       username: "Mona Darling",
//       handle: "@monadarling",
//     },
//     {
//       id: 4,
//       image:
//         "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
//       viewers: 238,
//       username: "LaBubu",
//       handle: "@labubu",
//     },
//   ];

//   const suggestions = [
//     {
//       id: 1,
//       name: "Your Lucky Penny",
//       username: "@luckyaspenny",
//       avatar:
//         "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//       mainImage:
//         "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
//       isOnline: true
//     },
//     {
//       id: 2,
//       name: "Your Bae",
//       username: "@lovelybae",
//       avatar:
//         "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//       mainImage:
//         "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
//       isOnline: true
//     },
//     {
//       id: 3,
//       name: "SugarDady 💖💰",
//       username: "@sugardaddy",
//       avatar:
//         "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
//       mainImage:
//         "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
//       isOnline: true
//     }
//   ];

//   const handleRoomClick = (room) => {
//     setSelectedRoom(room);
//   };

//   const closeModal = () => {
//     setSelectedRoom(null);
//   };

//   return (
//     <div className="bg-white flex flex-col items-center w-full min-h-screen">
//       <div className="bg-white w-full max-w-[1440px] relative">
//         <NavigationBarSection />

//         <div className="flex w-full min-h-screen">
//           <div className="hidden lg:block">
//             <LeftNavigationSection />
//           </div>

//           <div className="flex-1 flex flex-col w-full">
//             <div className="w-full max-w-[1200px] mx-auto px-4 py-6 pb-20 md:pb-6">
//               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                 {/* Live Room */}
//                 <div className="lg:col-span-2">
//                   <h1 className="text-2xl font-bold text-gray-800 mb-6">
//                     Live Room
//                   </h1>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     {liveRooms.map((room) => (
//                       <div
//                         key={room.id}
//                         className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow relative cursor-pointer"
//                         onClick={() => handleRoomClick(room)}
//                       >
//                         <img
//                           src={room.image}
//                           alt={room.username}
//                           className="w-full h-56 object-cover rounded-xl"
//                         />
//                         <div className="absolute top-3 left-3 bg-black/50 text-white px-2 py-1 rounded-md flex items-center gap-1 text-xs">
//                           <EyeIcon className="w-3 h-3" />
//                           {room.viewers}
//                         </div>
//                         <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/40 px-3 py-1 rounded-md text-sm font-medium text-white">
//                           {room.username}
//                         </div>
//                         <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-200 rounded-xl flex items-center justify-center">
//                           <div className="text-white font-semibold text-lg">
//                             Join Live
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Suggestions */}
//                 <div className="lg:col-span-1 bg-[#FAF7FF] p-4 rounded-lg">
//                   <div className="flex justify-between items-center mb-4">
//                     <span className="text-gray-500 font-medium text-[16px]">
//                       Suggestions
//                     </span>
//                   </div>
//                   <div className="flex flex-col gap-3">
//                     {suggestions.map((s) => (
//                       <div
//                         key={s.id}
//                         className="relative w-full h-[111px] rounded-md overflow-hidden"
//                       >
//                         <img
//                           src={s.mainImage}
//                           alt={s.name}
//                           className="absolute inset-0 object-cover w-full h-full"
//                         />
//                         <div className="absolute inset-0 bg-black/30" />
//                         <div className="absolute top-2 left-2 bg-black/20 text-white text-[8px] px-2 py-1 rounded-[14px]">
//                           FREE
//                         </div>
//                         <div className="absolute top-[21px] left-[15px]">
//                           <img
//                             src={s.avatar}
//                             alt={s.name}
//                             className="w-[69px] h-[69px] rounded-full border border-[#FAF7FF]"
//                           />
//                           {s.isOnline && (
//                             <span className="absolute bottom-1 right-1 w-3 h-3 bg-[#0B9A6B] border border-[#F6EEFF] rounded-full" />
//                           )}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <FooterSection />
//         <MobileBottomNavigation />
//       </div>

//       {/* Modal Overlay */}
//       {selectedRoom && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
//             <LiveRoomSection selectedRoom={selectedRoom} onClose={closeModal} />
//           </div>
//         )}
//     </div>
//   );
// }




"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  EyeIcon,
  AlertTriangle,
  Gift,
  Heart,
  X,
  Send,
  Smile,
  Camera,
  Mic,
  Phone,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FooterSection,
  NavigationBarSection,
  LeftNavigationSection,
  MobileBottomNavigation,
} from "@/components/sections";

/* ---------- Types ---------- */

type Room = {
  id: number;
  image: string;
  viewers: number;
  username: string;
  handle: string;
};

type LiveRoomSectionProps = {
  selectedRoom: Room | null;
  onClose: () => void;
};

type Particle = { id: number; type: "heart" | "gift"; x: number; duration: number };

/* ---------- LiveRoomSection (modal content) ---------- */

const LiveRoomSection: React.FC<LiveRoomSectionProps> = ({ selectedRoom, onClose }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const room = {
    viewers: selectedRoom?.viewers ?? 238,
    username: selectedRoom?.username ?? "Sam Wilson",
    handle: selectedRoom?.handle ?? "@sugar&spice",
    image:
      selectedRoom?.image ??
      "https://images.pexels.com/photos/7562313/pexels-photo-7562313.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
  };

  const chatSeed = [
    {
      id: 1,
      username: "Rapper 007",
      message: "Lets collab?",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      id: 2,
      username: "Gamer",
      message: "Love the rap bruh 😎",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
    {
      id: 3,
      username: "Aliceinwonderland",
      message: "Let me see how you look in person 😉",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
    },
  ];

  const videoSrc =
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  const [particles, setParticles] = useState<Particle[]>([]);
  const [heartsRunning, setHeartsRunning] = useState(false);
  const [giftsRunning, setGiftsRunning] = useState(false);

  // In browser setInterval returns number
  const heartsIntervalRef = useRef<number | null>(null);
  const giftsIntervalRef = useRef<number | null>(null);
  const particleIdRef = useRef(0);

  const spawnParticle = useCallback((type: "heart" | "gift") => {
    const id = ++particleIdRef.current;
    const duration = 1500 + Math.random() * 800;
    const x = 68 + Math.random() * 28; // percentage from left
    const p: Particle = { id, type, x, duration };
    setParticles((prev) => [...prev, p]);
    // cleanup after duration
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((pp) => pp.id !== id));
    }, duration);
  }, []);

  useEffect(() => {
    if (heartsRunning) {
      if (heartsIntervalRef.current === null) {
        heartsIntervalRef.current = window.setInterval(() => spawnParticle("heart"), 220);
      }
    } else if (heartsIntervalRef.current !== null) {
      window.clearInterval(heartsIntervalRef.current);
      heartsIntervalRef.current = null;
    }

    return () => {
      if (heartsIntervalRef.current !== null) {
        window.clearInterval(heartsIntervalRef.current);
        heartsIntervalRef.current = null;
      }
    };
  }, [heartsRunning, spawnParticle]);

  useEffect(() => {
    if (giftsRunning) {
      if (giftsIntervalRef.current === null) {
        giftsIntervalRef.current = window.setInterval(() => spawnParticle("gift"), 320);
      }
    } else if (giftsIntervalRef.current !== null) {
      window.clearInterval(giftsIntervalRef.current);
      giftsIntervalRef.current = null;
    }

    return () => {
      if (giftsIntervalRef.current !== null) {
        window.clearInterval(giftsIntervalRef.current);
        giftsIntervalRef.current = null;
      }
    };
  }, [giftsRunning, spawnParticle]);

  // play video safely (type checked)
  useEffect(() => {
    if (videoRef.current) {
      // play returns a Promise in browsers — swallow rejection if autoplay blocked
      const p = videoRef.current.play();
      if (p && typeof (p as Promise<void>).catch === "function") {
        (p as Promise<void>).catch(() => {
          /* ignore autoplay rejection */
        });
      }
    }
  }, []);

  const initials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="relative mx-4 h-[85vh] w-full max-w-5xl overflow-hidden rounded-xl ring-1 ring-white/20">
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          poster={room.image}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent" />

      <div className="absolute left-6 top-4 flex items-center gap-3">
        <Avatar className="h-14 w-14 ring-1 ring-white/30">
          <AvatarImage src={room.image} />
          <AvatarFallback>{initials(room.username)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-lg font-semibold text-white">{room.username}</span>
          <span className="text-sm text-white/70">{room.handle}</span>
        </div>
      </div>

      <div className="absolute right-4 top-4 flex items-center gap-2">
        <span className="mr-1 inline-flex h-2 w-2 animate-pulse rounded-full bg-red-500" />
        <Badge className="flex items-center gap-1 rounded-full border-white/30 bg-black/10 px-2 py-1 text-white backdrop-blur">
          <EyeIcon className="h-3 w-3" />
          <span className="text-[11px] font-medium">{room.viewers}</span>
        </Badge>
        <Button variant="ghost" size="icon" className="text-white hover:bg-black/40">
          <AlertTriangle className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-black/40">
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="absolute bottom-28 left-6 flex w-[360px] flex-col gap-3">
        {chatSeed.map((chat) => (
          <div key={chat.id} className="flex items-center gap-3">
            <Avatar className="h-11 w-11">
              <AvatarImage src={chat.avatar} />
              <AvatarFallback>{chat.username.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-white">{chat.username}</div>
              <div className="truncate text-xs text-white/70">{chat.message}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />

      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) scale(0.9);
            opacity: 1;
          }
          100% {
            transform: translateY(-160px) scale(1.15);
            opacity: 0;
          }
        }
      `}</style>

      <div className="pointer-events-none absolute inset-0">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute"
            style={{
              left: p.x + "%",
              bottom: "84px",
              animation: `float-up ${p.duration}ms ease-out forwards`,
            }}
          >
            {p.type === "heart" ? (
              <Heart className="h-6 w-6 text-red-500 fill-current drop-shadow" />
            ) : (
              <Gift className="h-6 w-6 text-yellow-400 drop-shadow" />
            )}
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-20 items-center gap-3 px-6">
        <div className="flex-1 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20 backdrop-blur">
          <input
            type="text"
            placeholder="Comment"
            className="w-full bg-transparent text-sm font-medium text-white placeholder:text-white/60 outline-none"
          />
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setHeartsRunning((v) => !v)}
          className={`text-white hover:bg-black/40 ${heartsRunning ? "animate-pulse" : ""}`}
        >
          <Heart className={`h-5 w-5 ${heartsRunning ? "text-red-500 fill-current" : ""}`} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setGiftsRunning((v) => !v)}
          className={`text-white hover:bg-black/40 ${giftsRunning ? "animate-pulse" : ""}`}
        >
          <Gift className={`h-5 w-5 ${giftsRunning ? "text-yellow-400" : ""}`} />
        </Button>
      </div>
    </div>
  );
};

/* ---------- LiveRoomsPage (container) ---------- */

export default function LiveRoomsPage(): JSX.Element {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const liveRooms: Room[] = [
    {
      id: 1,
      image:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      viewers: 238,
      username: "Sam Wilson",
      handle: "@Sugar&spice",
    },
    {
      id: 2,
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      viewers: 238,
      username: "Red Ginger",
      handle: "@Redginger",
    },
    {
      id: 3,
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      viewers: 238,
      username: "Mona Darling",
      handle: "@monadarling",
    },
    {
      id: 4,
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      viewers: 238,
      username: "LaBubu",
      handle: "@labubu",
    },
  ];

  const suggestions = [
    {
      id: 1,
      name: "Your Lucky Penny",
      username: "@luckyaspenny",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      mainImage:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      isOnline: true,
    },
    {
      id: 2,
      name: "Your Bae",
      username: "@lovelybae",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      mainImage:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      isOnline: true,
    },
    {
      id: 3,
      name: "SugarDady 💖💰",
      username: "@sugardaddy",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      mainImage:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      isOnline: true,
    },
  ];

  const handleRoomClick = (room: Room) => {
    setSelectedRoom(room);
  };

  const closeModal = () => {
    setSelectedRoom(null);
  };

  return (
    <div className="bg-white flex flex-col items-center w-full min-h-screen">
      <div className="bg-white w-full max-w-[1440px] relative">
        <NavigationBarSection />

        <div className="flex w-full min-h-screen">
          <div className="hidden lg:block">
            <LeftNavigationSection />
          </div>

          <div className="flex-1 flex flex-col w-full">
            <div className="w-full max-w-[1200px] mx-auto px-4 py-6 pb-20 md:pb-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Live Room */}
                <div className="lg:col-span-2">
                  <h1 className="text-2xl font-bold text-gray-800 mb-6">Live Room</h1>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {liveRooms.map((room) => (
                      <div
                        key={room.id}
                        className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow relative cursor-pointer"
                        onClick={() => handleRoomClick(room)}
                      >
                        <img src={room.image} alt={room.username} className="w-full h-56 object-cover rounded-xl" />
                        <div className="absolute top-3 left-3 bg-black/50 text-white px-2 py-1 rounded-md flex items-center gap-1 text-xs">
                          <EyeIcon className="w-3 h-3" />
                          {room.viewers}
                        </div>
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/40 px-3 py-1 rounded-md text-sm font-medium text-white">
                          {room.username}
                        </div>
                        <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-200 rounded-xl flex items-center justify-center">
                          <div className="text-white font-semibold text-lg">Join Live</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggestions */}
                <div className="lg:col-span-1 bg-[#FAF7FF] p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-500 font-medium text-[16px]">Suggestions</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    {suggestions.map((s) => (
                      <div key={s.id} className="relative w-full h-[111px] rounded-md overflow-hidden">
                        <img src={s.mainImage} alt={s.name} className="absolute inset-0 object-cover w-full h-full" />
                        <div className="absolute inset-0 bg-black/30" />
                        <div className="absolute top-2 left-2 bg-black/20 text-white text-[8px] px-2 py-1 rounded-[14px]">FREE</div>
                        <div className="absolute top-[21px] left-[15px]">
                          <img src={s.avatar} alt={s.name} className="w-[69px] h-[69px] rounded-full border border-[#FAF7FF]" />
                          {s.isOnline && <span className="absolute bottom-1 right-1 w-3 h-3 bg-[#0B9A6B] border border-[#F6EEFF] rounded-full" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <FooterSection />
        <MobileBottomNavigation />
      </div>

      {/* Modal Overlay */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <LiveRoomSection selectedRoom={selectedRoom} onClose={closeModal} />
        </div>
      )}
    </div>
  );
}
