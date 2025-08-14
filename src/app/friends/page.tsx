// import React from "react";
// import { AppLayout } from "@/components/layouts/AppLayout";

// export default function FriendsPage() {
//   return (
//     <AppLayout>
//       <div className="min-h-screen bg-[#faf7ff] flex items-center justify-center">
//         <div className="text-center p-8">
//           <div className="w-24 h-24 bg-[#6c3b9f] rounded-full flex items-center justify-center mx-auto mb-6">
//             <span className="text-white text-2xl">👥</span>
//           </div>
//           <h1 className="text-3xl font-bold text-[#6c3b9f] mb-4 font-['Sofia_Sans',sans-serif]">
//             Coming Soon!
//           </h1>
//           <p className="text-lg text-gray-600 mb-6 font-['Poppins',sans-serif]">
//             Developers are currently working on this feature.
//           </p>
//           <p className="text-md text-gray-500 font-['Poppins',sans-serif]">
//             We will be coming soon!
//           </p>
//         </div>
//       </div>
//     </AppLayout>
//   );
// }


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
