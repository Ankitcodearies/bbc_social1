"use client";

import React, { useRef } from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export const StoryHighlightsSection = (): JSX.Element => {
  // Story data for mapping
  const stories = [
    {
      id: 1,
      name: "Your Story",
      image:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: false,
    },
    {
      id: 2,
      name: "SweetNSultry",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 3,
      name: "AfterDark",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 4,
      name: "ThirstQueen",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 5,
      name: "VelvetTouch",
      image:
        "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 6,
      name: "KissMeLater",
      image:
        "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 7,
      name: "SugarBaby",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
     {
      id: 8,
      name: "AfterDark",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 9,
      name: "ThirstQueen",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 10,
      name: "VelvetTouch",
      image:
        "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 11,
      name: "KissMeLater",
      image:
        "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
    {
      id: 12,
      name: "SugarBaby",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      hasGradientBorder: true,
    },
  ];

  // Drag-to-scroll refs and handlers (mouse)
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDownRef.current = true;
    // Improve UX with grabbing cursor while dragging
    el.style.cursor = "grabbing";
    const rect = el.getBoundingClientRect();
    startXRef.current = e.pageX - rect.left;
    scrollLeftRef.current = el.scrollLeft;
  };

  const endDrag = () => {
    const el = scrollRef.current;
    if (!el) return;
    isDownRef.current = false;
    el.style.cursor = "grab";
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current) return;
    e.preventDefault();
    const el = scrollRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.pageX - rect.left;
    const walk = x - startXRef.current; // px moved
    el.scrollLeft = scrollLeftRef.current - walk;
  };

  return (
    <Card className="w-full h-[100px] md:h-[145px] bg-[#faf7ff] rounded-md shadow-[1px_1px_26.3px_#e7e2ecb2] mt-4 md:mt-8">
      <CardContent className="p-0">
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex items-center gap-1 md:gap-2 pt-3 md:pt-5 pl-3 md:pl-6 overflow-x-auto scrollbar-hide cursor-grab select-none"
            onMouseDown={onMouseDown}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
            onMouseMove={onMouseMove}
          >
            {stories.map((story) => (
              <div
                key={story.id}
                className="flex flex-col w-[60px] md:w-[86px] items-center gap-[3px] cursor-pointer hover:scale-105 transition-transform flex-shrink-0"
              >
                {/* Story avatar with or without gradient border */}
                {story.hasGradientBorder ? (
                  <div className="relative self-stretch w-full h-[60px] md:h-[86px] flex items-center justify-center">
                    {/* Gradient border */}
                    <div className="absolute w-full h-full rounded-full bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500 p-1">
                      <div className="w-full h-full rounded-full bg-white p-1">
                        <Avatar className="w-full h-full min-w-0">
                          <AvatarImage
                            src={story.image}
                            alt={story.name}
                            className="object-cover"
                          />
                        </Avatar>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <Avatar className="w-[60px] h-[60px] md:w-[86px] md:h-[86px] border-2 border-gray-300">
                      <AvatarImage
                        src={story.image}
                        alt={story.name}
                        className="object-cover"
                      />
                    </Avatar>
                    {/* Plus icon for "Your Story" */}
                    <div className="absolute bottom-0 right-0 w-4 h-4 md:w-6 md:h-6 bg-[#6c3b9f] rounded-full flex items-center justify-center border-2 border-white">
                      <span className="text-white text-xs md:text-sm font-bold">+</span>
                    </div>
                  </div>
                )}

                {/* Story name */}
                <div className="inline-flex h-[19px] items-center justify-center p-2.5">
                  <div className="w-fit mt-[-7.50px] mb-[-5.50px] font-medium text-black text-[6px] md:text-[8px] font-['Poppins',sans-serif] text-center truncate max-w-[60px] md:max-w-[86px]">
                    {story.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

