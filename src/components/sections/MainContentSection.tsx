"use client";

import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  HeartIcon, 
  MessageCircleIcon, 
  ShareIcon, 
  DollarSignIcon,
  MoreHorizontalIcon,
  SendIcon,
  ImageIcon,
  VideoIcon,
  SmileIcon,
  PlayIcon,
  LockIcon,
  CheckCircleIcon
} from "lucide-react";

export const MainContentSection = (): JSX.Element => {
  // Post data for mapping
  const posts = [
    {
      id: 1,
      user: {
        name: "ThunderThighs",
        avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
        verified: true,
        timeAgo: "20 mins ago",
      },
      content:
        "This started out innocent, I swear. But the more I looked at myself, the more I wanted to show you everything. Just a taste for now… unless you ask nicely.",
      media: {
        type: "video",
        src: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=650&h=400&fit=crop",
        hasPlayButton: true,
      },
      engagement: {
        reactions: "824",
        comments: "72",
        shares: "35",
      },
    },
    {
      id: 2,
      user: {
        name: "Hot Pants",
        avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
        verified: false,
        timeAgo: "5 hours ago",
      },
      content: "Too hot to handle. Too many to pick. Too late to look away.",
      media: {
        type: "image",
        src: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=650&h=400&fit=crop",
      },
      engagement: {
        reactions: "12.5K",
        comments: "211",
        shares: "92",
      },
    },
    {
      id: 3,
      user: {
        name: "LoverBoy",
        avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
        verified: false,
        timeAgo: "Yesterday",
      },
      content:
        "This space wasn't made for us, so we built our own.\nEvery touch, every glance, every bold photo is a quiet rebellion.\nWe are softness and strength, glitter and grit. Queer and unapologetic.\nSome say we're 'too much.'\n\nToo loud. Too loving. Too free.\n\nBut the truth? We're just getting started.\nCome closer. Feel the heat, the pride, the power.\nBecause when we love, we love without shame.\nAnd when we show up like this, we don't ask for permission.",
      media: null,
      engagement: {
        reactions: "42",
        comments: "5",
        shares: "15",
      },
    },
    {
      id: 4,
      user: {
        name: "Oswald Grr",
        avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
        verified: true,
        timeAgo: "2 days ago",
      },
      content:
        "Who would you choose to spend the night with… or would you just take us all? 😈 Either way, we didn't stop at just pictures. The real fun is on video, but only if you're bold enough to subscribe. 💋",
      media: {
        type: "locked",
        src: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=650&h=400&fit=crop",
      },
      engagement: {
        reactions: "102K",
        comments: "912",
        shares: "23k",
      },
    },
  ];

  return (
    <section className="w-full   mx-auto bg-[#faf7ff] rounded overflow-hidden py-4 md:py-8 px-3 md:px-6 space-y-4 md:space-y-6 mt-8">
      {/* Post creation card */}
      <Card className="shadow-[0px_2px_92px_#6c3b9f1a] bg-white">
        <CardContent className="p-3 md:p-5">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-start gap-3 md:gap-5">
              <Avatar className="w-[31px] h-8 border border-solid border-[#6c3b9f] flex-shrink-0">
                <AvatarImage src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop" />
              </Avatar>
              <div className="flex items-center justify-between w-full bg-[#f6f4ff] rounded-lg px-[15px] py-[7px]">
                <Input
                  className="border-0 bg-transparent shadow-none font-normal italic text-[#898989] text-xs p-0 h-auto focus-visible:ring-0 flex-1"
                  placeholder="What are you feeling today?"
                />
                <SendIcon className="w-4 h-4 text-[#6c3b9f] cursor-pointer hover:text-[#9c5cb1] transition-colors" />
              </div>
            </div>
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-2 md:gap-3">
                <ImageIcon className="w-5 h-5 text-[#6c3b9f] cursor-pointer hover:text-[#9c5cb1] transition-colors" />
                <VideoIcon className="w-5 h-5 text-[#6c3b9f] cursor-pointer hover:text-[#9c5cb1] transition-colors" />
                <SmileIcon className="w-5 h-5 text-[#6c3b9f] cursor-pointer hover:text-[#9c5cb1] transition-colors" />
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="h-7 md:h-8 px-2 md:px-4 border-[#6c3b9f] text-[#6c3b9f] text-xs md:text-[13px] font-semibold rounded-lg hover:bg-[#f6f4ff]"
                >
                  Draft
                </Button>
                <Button className="h-7 md:h-8 px-2 md:px-4 bg-gradient-to-r from-[#6c3b9f] to-[#9c5cb1] text-[#f6eeff] text-xs md:text-[13px] font-semibold rounded-lg hover:from-[#5a2f85] hover:to-[#8a4a9f]">
                  Post
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Posts feed */}
      {posts.map((post) => (
        <Card
          key={post.id}
          className="shadow-[0px_2px_92px_#6c3b9f1a] bg-white"
        >
          <CardContent className="p-3 md:p-6">
            <div className="flex flex-col gap-[9px]">
              {/* Post header with user info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Avatar className="w-8 md:w-10 h-8 md:h-10">
                    <AvatarImage src={post.user.avatar} alt={post.user.name} />
                    <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col ml-2 min-w-0 flex-1">
                    <div className="flex items-center gap-1 pl-2">
                      <span className="font-medium text-xs md:text-sm leading-6 truncate">
                        {post.user.name}
                      </span>
                      {post.user.verified && (
                        <CheckCircleIcon className="w-3 md:w-4 h-3 md:h-4 text-blue-500 flex-shrink-0" />
                      )}
                    </div>
                    <span className="text-[10px] md:text-xs text-[#898989] pl-2 -mt-1">
                      {post.user.timeAgo}
                    </span>
                  </div>
                </div>
                <button>
                  <MoreHorizontalIcon className="w-4 h-4 text-[#898989] hover:text-black transition-colors flex-shrink-0" />
                </button>
              </div>

              {/* Post content */}
              <p className="text-xs md:text-sm leading-5 font-normal whitespace-pre-line">{post.content}</p>

              {/* Post media */}
              {post.media && (
                <div className="relative w-full h-[200px] md:h-[303px] rounded-lg overflow-hidden">
                  {post.media.type === "video" && (
                    <div
                      className="relative w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${post.media.src})` }}
                    >
                      {post.media.hasPlayButton && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-[35px] md:w-[42px] h-[35px] md:h-[42px] bg-black/50 rounded-full flex items-center justify-center cursor-pointer hover:bg-black/70 transition-colors">
                            <PlayIcon className="w-5 md:w-6 h-5 md:h-6 text-white ml-1" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  {post.media.type === "image" && (
                    <div
                      className="w-full h-full bg-cover bg-center rounded"
                      style={{ backgroundImage: `url(${post.media.src})` }}
                    />
                  )}
                  {post.media.type === "locked" && (
                    <div
                      className="relative w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${post.media.src})` }}
                    >
                      <div className="absolute inset-0 bg-[#f2edf9ed] flex flex-col items-center justify-center">
                        <LockIcon className="w-6 md:w-8 h-6 md:h-8 mb-3 md:mb-5 text-[#6c3b9f]" />
                        <Button className="w-24 md:w-32 h-8 md:h-9 bg-[#6c3b9f] rounded-full shadow-lg hover:bg-[#5a2f85] transition-colors">
                          <span className="text-[10px] md:text-xs font-semibold text-[#f6eeff] tracking-[1.5px] md:tracking-[2.00px]">
                            SUBSCRIBE
                          </span>
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex flex-col p-0">
            {/* Engagement stats */}
            <div className="w-full px-3 md:px-6 py-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[5px]">
                  <div className="flex items-center">
                    <div className="w-[18px] md:w-[22px] h-[18px] md:h-[22px] bg-red-500 rounded-full flex items-center justify-center text-white text-[10px] md:text-xs">❤️</div>
                    <div className="w-[18px] md:w-[22px] h-[18px] md:h-[22px] bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px] md:text-xs -ml-[5px] md:-ml-[7px]">👍</div>
                    <div className="w-[18px] md:w-[22px] h-[18px] md:h-[22px] bg-yellow-500 rounded-full flex items-center justify-center text-white text-[10px] md:text-xs -ml-[5px] md:-ml-[7px]">😍</div>
                  </div>
                  <span className="text-[10px] md:text-xs text-[#898989]">
                    {post.engagement.reactions}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] md:text-xs text-[#898989]">
                    {post.engagement.comments} Comments
                  </span>
                  <div className="w-[3px] md:w-[5px] h-[3px] md:h-[5px] bg-[#6c3b9f] rounded-full mx-1 md:mx-2" />
                  <span className="text-[10px] md:text-xs text-[#898989]">
                    {post.engagement.shares} Shares
                  </span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Action buttons */}
            <div className="flex items-center justify-between w-full px-3 md:px-6 py-1">
              <Button
                variant="ghost"
                className="flex items-center gap-1 md:gap-1.5 text-xs md:text-sm font-normal text-black hover:text-[#6c3b9f] hover:bg-[#f6f4ff] px-2 md:px-4"
              >
                <HeartIcon className="w-3 md:w-4 h-3 md:h-4" />
                <span className="hidden sm:inline">Like</span>
              </Button>
              <Button
                variant="ghost"
                className="flex items-center gap-1 md:gap-1.5 text-xs md:text-sm font-normal text-black hover:text-[#6c3b9f] hover:bg-[#f6f4ff] px-2 md:px-4"
              >
                <MessageCircleIcon className="w-3 md:w-4 h-3 md:h-4" />
                <span className="hidden sm:inline">Comment</span>
              </Button>
              <Button
                variant="ghost"
                className="flex items-center gap-1 md:gap-1.5 text-xs md:text-sm font-normal text-black hover:text-[#6c3b9f] hover:bg-[#f6f4ff] px-2 md:px-4"
              >
                <ShareIcon className="w-3 md:w-4 h-3 md:h-4" />
                <span className="hidden sm:inline">Share</span>
              </Button>
              <Button
                variant="ghost"
                className="flex items-center gap-1 md:gap-1.5 text-xs md:text-sm font-normal text-black hover:text-[#6c3b9f] hover:bg-[#f6f4ff] px-2 md:px-4"
              >
                <DollarSignIcon className="w-3 md:w-4 h-3 md:h-4" />
                <span className="hidden lg:inline">Send Tip</span>
                <span className="lg:hidden">Tip</span>
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </section>
  );
};