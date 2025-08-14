"use client";

import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { 
  FooterSection,
  LeftNavigationSection,
  MainContentSection,
  NavigationBarSection,
  RightSidebarSection,
  StoryHighlightsSection,
  MobileBottomNavigation
} from "./sections";

export const Home = (): JSX.Element => {
  return (
    <div className="bg-white flex flex-col items-center w-full min-h-screen">
      <div className="bg-white w-full max-w-[1440px] relative">
        {/* Background gradients */}
        <div className="absolute w-full h-full top-0 left-0 pointer-events-none overflow-hidden">
          <div className="relative w-full h-full">
            <div className="absolute w-[300px] md:w-[537px] h-[1000px] md:h-[1825px] top-[61px] left-0 rounded-[268.71px/912.66px] blur-[150px] md:blur-[250px] bg-gradient-to-br from-pink-100/20 to-purple-100/20" />
            <div className="absolute w-[200px] md:w-[370px] h-[1000px] md:h-[1777px] top-[1500px] md:top-[2990px] right-0 md:left-[1070px] rounded-[185px/888.43px] blur-[150px] md:blur-[250px] bg-gradient-to-br from-pink-200/30 to-purple-200/30" />
          </div>
        </div>

        {/* Main layout structure */}
        <div className="relative w-full">
          {/* Navigation Bar */}
          <NavigationBarSection />

          {/* Main Content Container */}
          <div className="flex w-full min-h-screen">
            {/* Left Navigation - Hidden on mobile and tablet */}
            <div className="hidden lg:block">
              <LeftNavigationSection />
            </div>

            {/* Main Content Area - Responsive */}
            <div className="flex-1 flex flex-col w-full">
              <div className="flex justify-center w-full">
                <div className="w-full max-w-[650px] px-2 lg:px-0">
                  {/* Story Highlights */}
                  <StoryHighlightsSection />

                  {/* Main Content */}
                  <MainContentSection />
                </div>
              </div>
            </div>

            {/* Right Sidebar - Hidden on mobile and tablet */}
            <div className="hidden xl:block">
              <RightSidebarSection />
            </div>
          </div>

          {/* Footer */}
          <FooterSection />
        </div>

        {/* Mobile Bottom Navigation */}
        <MobileBottomNavigation />
      </div>
    </div>
  );
};