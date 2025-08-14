// import React from "react";
// import {
//   Avatar,
//   AvatarFallback,
//   AvatarImage,
// } from "../../../components/ui/avatar";
// import { Button } from "../../../components/ui/button";
// import { Card, CardContent, CardFooter } from "../../../components/ui/card";
// import { Input } from "../../../components/ui/input";
// import { Separator } from "../../../components/ui/separator";

// export const MainContentSection = (): JSX.Element => {
//   // Post data for mapping
//   const posts = [
//     {
//       id: 1,
//       user: {
//         name: "ThunderThighs",
//         avatar: "/profile-image.svg",
//         verified: true,
//         timeAgo: "20 mins ago",
//       },
//       content:
//         "This started out innocent, I swear. But the more I looked at myself, the more I wanted to show you everything. Just a taste for now… unless you ask nicely.",
//       media: {
//         type: "video",
//         src: "/pexels-kamaji-ogino-5066278-1.png",
//         hasPlayButton: true,
//       },
//       engagement: {
//         reactions: "824",
//         comments: "72",
//         shares: "35",
//       },
//     },
//     {
//       id: 2,
//       user: {
//         name: "Hot Pants",
//         avatar: "/profile-image-2.svg",
//         verified: false,
//         timeAgo: "5 hours ago",
//       },
//       content: "Too hot to handle. Too many to pick. Too late to look away.",
//       media: {
//         type: "image",
//         src: "/post-image-1.svg",
//       },
//       engagement: {
//         reactions: "12.5K",
//         comments: "211",
//         shares: "92",
//       },
//     },
//     {
//       id: 3,
//       user: {
//         name: "LoverBoy",
//         avatar: "/profile-image-2.svg",
//         verified: false,
//         timeAgo: "Yesterday",
//       },
//       content:
//         "This space wasn't made for us, so we built our own.\nEvery touch, every glance, every bold photo is a quiet rebellion.\nWe are softness and strength, glitter and grit. Queer and unapologetic.\nSome say we're 'too much.'\n\nToo loud. Too loving. Too free.\n\nBut the truth? We're just getting started.\nCome closer. Feel the heat, the pride, the power.\nBecause when we love, we love without shame.\nAnd when we show up like this, we don't ask for permission.",
//       media: null,
//       engagement: {
//         reactions: "42",
//         comments: "5",
//         shares: "15",
//       },
//     },
//     {
//       id: 4,
//       user: {
//         name: "Oswald Grr",
//         avatar: "/profile-image.svg",
//         verified: true,
//         timeAgo: "2 days ago",
//       },
//       content:
//         "Who would you choose to spend the night with… or would you just take us all? 😈 Either way, we didn't stop at just pictures. The real fun is on video, but only if you're bold enough to subscribe. 💋",
//       media: {
//         type: "locked",
//         src: "..//post-image.png",
//       },
//       engagement: {
//         reactions: "102K",
//         comments: "912",
//         shares: "23k",
//       },
//     },
//   ];

//   return (
//     <section className="w-full max-w-[650px] mx-auto bg-[#faf7ff] rounded overflow-hidden py-8 px-6 space-y-6">
//       {/* Post creation card */}
//       <Card className="shadow-[0px_2px_92px_#6c3b9f1a] bg-white">
//         <CardContent className="p-5">
//           <div className="flex flex-col gap-3.5">
//             <div className="flex items-start gap-5">
//               <div className="w-[31px] h-8 rounded-full border border-solid border-[#6c3b9f] bg-[url(/frame-13-6.svg)] bg-cover bg-center" />
//               <div className="flex items-center justify-between w-full bg-[#f6f4ff] rounded-lg px-[15px] py-[7px]">
//                 <Input
//                   className="border-0 bg-transparent shadow-none font-normal italic text-[#898989] text-xs p-0 h-auto focus-visible:ring-0"
//                   placeholder="What are you feeling today?"
//                 />
//                 <img
//                   className="w-4 h-4"
//                   alt="Send"
//                   src="/material-symbols-send-rounded.svg"
//                 />
//               </div>
//             </div>
//             <div className="flex items-center justify-between mt-2">
//               <img alt="Formatting options" src="/frame-28.svg" />
//               <div className="flex items-center gap-2">
//                 <Button
//                   variant="outline"
//                   className="h-8 px-4 border-[#6c3b9f] text-[#6c3b9f] text-[13px] font-semibold rounded-lg"
//                 >
//                   Draft
//                 </Button>
//                 <Button className="h-8 px-4 bg-[linear-gradient(166deg,rgba(108,59,159,1)_0%,rgba(156,92,177,1)_100%)] text-[#f6eeff] text-[13px] font-semibold rounded-lg">
//                   Post
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Posts feed */}
//       {posts.map((post) => (
//         <Card
//           key={post.id}
//           className="shadow-[0px_2px_92px_#6c3b9f1a] bg-white"
//         >
//           <CardContent className="p-6">
//             <div className="flex flex-col gap-[9px]">
//               {/* Post header with user info */}
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center">
//                   <Avatar className="w-10 h-10">
//                     <AvatarImage src={post.user.avatar} alt={post.user.name} />
//                     <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
//                   </Avatar>
//                   <div className="flex flex-col ml-2">
//                     <div className="flex items-center gap-1 pl-2">
//                       <span className="font-medium text-sm leading-6">
//                         {post.user.name}
//                       </span>
//                       {post.user.verified && (
//                         <img
//                           className="w-4 h-4"
//                           alt="Verified"
//                           src="/lets-icons-check-fill.svg"
//                         />
//                       )}
//                     </div>
//                     <span className="text-xs text-[#898989] pl-2 -mt-1">
//                       {post.user.timeAgo}
//                     </span>
//                   </div>
//                 </div>
//                 <button>
//                   <img
//                     className="w-4 h-4"
//                     alt="More options"
//                     src="/ri-more-fill.svg"
//                   />
//                 </button>
//               </div>

//               {/* Post content */}
//               <p className="text-sm leading-5 font-normal">{post.content}</p>

//               {/* Post media */}
//               {post.media && (
//                 <div className="relative w-full h-[303px] rounded-lg overflow-hidden">
//                   {post.media.type === "video" && (
//                     <div
//                       className="relative w-full h-full bg-cover bg-center"
//                       style={{ backgroundImage: `url(${post.media.src})` }}
//                     >
//                       {post.media.hasPlayButton && (
//                         <img
//                           className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[42px] h-[42px]"
//                           alt="Play button"
//                           src="/play-button.svg"
//                         />
//                       )}
//                     </div>
//                   )}
//                   {post.media.type === "image" && (
//                     <div
//                       className="w-full h-full bg-cover bg-center rounded"
//                       style={{ backgroundImage: `url(${post.media.src})` }}
//                     />
//                   )}
//                   {post.media.type === "locked" && (
//                     <div
//                       className="relative w-full h-full bg-cover bg-center"
//                       style={{ backgroundImage: `url(${post.media.src})` }}
//                     >
//                       <div className="absolute inset-0 bg-[#f2edf9ed] flex flex-col items-center justify-center">
//                         <img
//                           className="w-8 h-8 mb-5"
//                           alt="Lock icon"
//                           src="/mingcute-lock-fill.svg"
//                         />
//                         <div className="relative w-32 h-9 bg-[#6c3b9f] rounded-full shadow-[6px_12px_17.1px_-9px_#73579066,0px_2px_9.5px_-14px_#00000040] flex items-center justify-center">
//                           <div className="absolute w-[30px] h-[30px] top-0 left-1.5 bg-[#e6ceff] rounded-[15px] blur-[14.55px]" />
//                           <div className="absolute w-4 h-[30px] top-1.5 right-0 bg-[#e6ceff] rounded-[8px/15px] blur-[14.55px]" />
//                           <span className="text-xs font-semibold text-[#f6eeff] tracking-[2.00px] z-10">
//                             SUBSCRIBE
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </CardContent>

//           <CardFooter className="flex flex-col p-0">
//             {/* Engagement stats */}
//             <div className="w-full px-6 py-2">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-[5px]">
//                   <div className="flex items-center">
//                     <img
//                       className="w-[22px] h-[22px]"
//                       alt="Reaction"
//                       src="/frame-56-1.svg"
//                     />
//                     <img
//                       className="w-[22px] h-[22px] -ml-[7px]"
//                       alt="Reaction"
//                       src="/frame-59.svg"
//                     />
//                     <img
//                       className="w-[22px] h-[22px] -ml-[7px]"
//                       alt="Reaction"
//                       src="/frame-58.svg"
//                     />
//                   </div>
//                   <span className="text-xs text-[#898989]">
//                     {post.engagement.reactions}
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-1">
//                   <span className="text-xs text-[#898989]">
//                     {post.engagement.comments} Comments
//                   </span>
//                   <div className="w-[5px] h-[5px] bg-[#6c3b9f] rounded-full mx-2" />
//                   <span className="text-xs text-[#898989]">
//                     {post.engagement.shares} Shares
//                   </span>
//                 </div>
//               </div>
//             </div>

//             <Separator />

//             {/* Action buttons */}
//             <div className="flex items-center justify-between w-full px-6 py-1">
//               <Button
//                 variant="ghost"
//                 className="flex items-center gap-1.5 text-sm font-normal text-black"
//               >
//                 <img className="w-4 h-4" alt="Like" src="/iconamoon-like.svg" />
//                 Like
//               </Button>
//               <Button
//                 variant="ghost"
//                 className="flex items-center gap-1.5 text-sm font-normal text-black"
//               >
//                 <img
//                   className="w-4 h-4"
//                   alt="Comment"
//                   src="/iconamoon-comment.svg"
//                 />
//                 Comment
//               </Button>
//               <Button
//                 variant="ghost"
//                 className="flex items-center gap-1.5 text-sm font-normal text-black"
//               >
//                 <img className="w-4 h-4" alt="Share" src="/lucide-share.svg" />
//                 Share
//               </Button>
//               <Button
//                 variant="ghost"
//                 className="flex items-center gap-1.5 text-sm font-normal text-black"
//               >
//                 <img className="w-4 h-4" alt="Send Tip" src="/ph-tip-jar.svg" />
//                 Send Tip
//               </Button>
//             </div>
//           </CardFooter>
//         </Card>
//       ))}
//     </section>
//   );
// };


