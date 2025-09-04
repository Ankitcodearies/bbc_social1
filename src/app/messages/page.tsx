
// "use client";

// import React from "react";
// import { AppLayout } from "@/components/layouts/AppLayout";
// import { ChatListSection } from "@/components/sections/ChatListSection";
// import { ChatContainerSection } from "@/components/sections/ChatContainerSection";
// import { MessageDisplaySection } from "@/components/sections/MessageDisplaySection";
// import { UserProfileSection } from "@/components/sections/UserProfileSection";


// export default function MessagesPage() {
//   return (
//     // allow this page to use the full width of the layout
//     <AppLayout showRightSidebar={false} showLeftSidebar={false} contentMaxWidthClass="max-w-full">
//       <div className="w-full min-h-screen bg-[#faf7ff] py-6 px-4 md:px-6">
//         <div className="mx-auto w-full flex gap-6 items-start">
//           {/* Left: Chat List */}
//           <aside className="hidden lg:block w-[320px] flex-shrink-0">
//             {/* sticky so header remains visible while scrolling messages */}
//             <div className="sticky top-24">
//               <ChatListSection />
//             </div>
//           </aside>

//           {/* Center: Chat header + messages */}
//           <main className="flex-1 min-h-[70vh] flex flex-col gap-4">
//             {/* Chat header - keep it visible */}
//             <div className="sticky top-0 z-10">
//               <ChatContainerSection />
//             </div>

//             {/* Messages area - takes remaining space, internal scrolling inside the section */}
//             <div className="flex-1 overflow-hidden">
//               <MessageDisplaySection />
//             </div>
//           </main>

//           {/* Right: User Profile */}
//           <aside className="hidden xl:block w-[350px] flex-shrink-0">
//             <div className="sticky top-24">
//               <UserProfileSection />
//             </div>
//           </aside>
//         </div>
//       </div>
//     </AppLayout>
//   );
// }


// app/messages/page.tsx
"use client";

import React from "react";
import { AppLayout } from "@/components/layouts/AppLayout";
import { ChatListSection } from "@/components/sections/ChatListSection";
import { ChatContainerSection } from "@/components/sections/ChatContainerSection";
import { MessageDisplaySection } from "@/components/sections/MessageDisplaySection";
import { UserProfileSection } from "@/components/sections/UserProfileSection";

export default function MessagesPage() {
  return (
    <AppLayout showRightSidebar={false} showLeftSidebar={false} contentMaxWidthClass="max-w-full">
      <div className="w-full min-h-screen bg-[#faf7ff] py-6 px-4 md:px-6">
        <div className="mx-auto w-full flex gap-6 items-start">
          {/* Left: Chat List */}
          <aside className="hidden lg:block w-[320px] flex-shrink-0">
            <div className="sticky top-24">
              <ChatListSection />
            </div>
          </aside>

          {/* Center: Chat header + messages */}
          <main className="flex-1 min-h-[70vh] flex flex-col gap-4">
            <div className="sticky top-0 z-10">
              <ChatContainerSection />
            </div>

            {/* <div className="flex-1 overflow-hidden">
              <MessageDisplaySection />
            </div> */}
          </main>

          {/* Right: User Profile */}
          <aside className="hidden xl:block w-[350px] flex-shrink-0">
            <div className="sticky top-24">
              <UserProfileSection />
            </div>
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}
