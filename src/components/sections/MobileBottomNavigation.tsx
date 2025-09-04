import React from "react";
import { 
  HomeIcon, 
  SearchIcon, 
  HeartIcon, 
  MessageCircleIcon, 
  UserIcon 
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const MobileBottomNavigation = (): JSX.Element => {
  const pathname = usePathname();

  const navItems = [
    { icon: <HomeIcon size={20} />, label: "Home", href: "/" },
    { icon: <SearchIcon size={20} />, label: "Explore", href: "/explore" },
    { icon: <HeartIcon size={20} />, label: "Matches", href: "/matches" },
    { icon: <MessageCircleIcon size={20} />, label: "Messages", href: "/messages" },
    { icon: <UserIcon size={20} />, label: "Profile", href: "/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden mobile-safe-area">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item, index) => (
          <Link key={index} href={item.href}>
            <button
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] ${
                pathname === item.href
                  ? "text-[#6c3b9f] bg-[#f6f4ff]"
                  : "text-gray-600 hover:text-[#6c3b9f] hover:bg-[#f6f4ff]"
              }`}
            >
              {item.icon}
              <span className="text-xs font-medium font-['Poppins',sans-serif]">
                {item.label}
              </span>
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
};
