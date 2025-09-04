

import React from "react";
import { AppLayout } from "@/components/layouts/AppLayout";
import { FriendRequestsSection } from "@/components/sections/FriendRequestsSection";
import { FriendsListSection } from "@/components/sections/FriendsListSection";

export default function FriendsPage() {
  return (
    <AppLayout>
      <div className="min-h-screen bg-[#faf7ff] flex flex-col gap-8 p-4">
        <FriendRequestsSection />
        <FriendsListSection />
      </div>
    </AppLayout>
  );
}
