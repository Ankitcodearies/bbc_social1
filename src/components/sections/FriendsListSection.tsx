"use client";
import {
  EyeIcon,
  MessageCircleIcon,
  MoreHorizontalIcon,
  SearchIcon,
} from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const friendsData = [
 { id: 1, name: "Satin Desire", status: "Online Now", avatar: "https://i.pravatar.cc/150?img=11", isOnline: true },
  { id: 2, name: "Vikrant Messi", status: "1 hour ago", avatar: "https://i.pravatar.cc/150?img=12", isOnline: false },
  { id: 3, name: "Darlings", status: "Online Now", avatar: "https://i.pravatar.cc/150?img=13", isOnline: true },
  { id: 4, name: "NVM", status: "2 days ago", avatar: "https://i.pravatar.cc/150?img=14", isOnline: false },
  { id: 5, name: "Aarti K.", status: "Online Now", avatar: "https://i.pravatar.cc/150?img=15", isOnline: true },
  { id: 6, name: "Rajan P.", status: "Online Now", avatar: "https://i.pravatar.cc/150?img=16", isOnline: true },
  { id: 7, name: "Tamanna", status: "Online Now", avatar: "https://i.pravatar.cc/150?img=17", isOnline: true },
  { id: 8, name: "Dev", status: "Online Now", avatar: "https://i.pravatar.cc/150?img=18", isOnline: true },
  // extras (hidden until See All)
  { id: 9, name: "Lina", status: "5 mins ago", avatar: "https://i.pravatar.cc/150?img=25", isOnline: true },
  { id: 10, name: "Suresh", status: "3 hours ago", avatar: "https://i.pravatar.cc/150?img=26", isOnline: false },
  { id: 11, name: "Priya", status: "Yesterday", avatar: "https://i.pravatar.cc/150?img=27", isOnline: false },
  { id: 12, name: "Anil", status: "1 week ago", avatar: "https://i.pravatar.cc/150?img=28", isOnline: false },
];

export const FriendsListSection = (): JSX.Element => {
  const [showAll, setShowAll] = useState(false);
  const defaultVisible = 8; // keeps initial display identical
  const visibleFriends = showAll ? friendsData : friendsData.slice(0, defaultVisible);

  const initials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <section className="w-full bg-[#faf7ff] p-4">
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5 p-2.5">
          <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg tracking-[0] leading-[normal]">
            Your Friends ({friendsData.length})
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative w-[200px]">
            <Input
              placeholder="Search Friends..."
              className="w-full h-7 bg-[#f6eeff] border-0 rounded text-xs [font-family:'Poppins',Helvetica] font-normal text-[#9198a6] pl-8"
            />
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 text-[#9198a6]" />
          </div>

          <Button variant="ghost" size="sm" className="w-[30px] h-7 p-0">
            <img className="w-[30px] h-7" alt="Frame" src="/frame-186.svg" />
          </Button>
        </div>
      </header>

      {/* Medium cards: between original and small; same layout & responsiveness */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {visibleFriends.map((friend) => (
          <Card
            key={friend.id}
            className="w-full md:w-[264px] h-[128px] rounded-md border border-solid border-[#eee6ff] overflow-hidden"
          >
            <CardContent className="p-[16px] h-full flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <Avatar className="w-[36px] h-[36px]">
                    <AvatarImage src={friend.avatar} alt={friend.name} />
                    <AvatarFallback>{initials(friend.name)}</AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col">
                    <h3 className="[font-family:'Poppins',Helvetica] font-medium text-black text-lg tracking-[0] leading-[normal]">
                      {friend.name}
                    </h3>
                    <p className="[font-family:'Poppins',Helvetica] font-medium text-[#818181] text-xs tracking-[0] leading-[normal]">
                      {friend.status}
                    </p>
                  </div>
                </div>

                <Button variant="ghost" size="sm" className="w-4 h-4 p-0">
                  <MoreHorizontalIcon className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex gap-1.5 mt-auto">
                <Button className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#6c3b9f] rounded h-auto">
                  <MessageCircleIcon className="w-3 h-3" />
                  <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#f6eeff] text-xs tracking-[0] leading-[normal]">
                    Message
                  </span>
                </Button>

                <Button
                  variant="secondary"
                  className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#e4e7eb] rounded h-auto"
                >
                  <EyeIcon className="w-3 h-3" />
                  <span className="[font-family:'Poppins',Helvetica] font-semibold text-gray-700 text-xs tracking-[0] leading-[normal]">
                    Profile
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button
          onClick={() => setShowAll((s) => !s)}
          variant="link"
          className="[font-family:'Poppins',Helvetica] font-normal text-[#6c3b9f] text-xs tracking-[0] leading-[normal] h-auto p-0"
          aria-expanded={showAll}
        >
          {showAll ? "Show Less" : "See All"}
        </Button>
      </div>
    </section>
  );
};
