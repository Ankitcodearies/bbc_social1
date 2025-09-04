"use client";

import React from "react";
import { AppLayout } from "@/components/layouts/AppLayout";
import { StoryHighlightsSection, MainContentSection } from "@/components/sections";

export default function ExplorePage(): JSX.Element {
  return (
    // hide right sidebar and increase centered column width just on this page
    <AppLayout showRightSidebar={false} contentMaxWidthClass="max-w-[850px]">
      <div>
        <StoryHighlightsSection />
        <MainContentSection />
      </div>
    </AppLayout>
  );
}




// "use client";

// import React from "react";
// import { AppLayout } from "@/components/layouts/AppLayout";
// import { StoryHighlightsSection, MainContentSection } from "@/components/sections";

// export default function ExplorePage(): JSX.Element {
//   return (
//     <AppLayout showRightSidebar={false}>
//       <div>
//         <StoryHighlightsSection />
//         <MainContentSection />
//       </div>
//     </AppLayout>
//   );
// }


