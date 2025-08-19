




// import React from "react";
// import {
//   Avatar,
//   AvatarFallback,
//   AvatarImage,
// } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";
// import { Input } from "@/components/ui/input";
// import { Paperclip, Gift, Mic } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card"; // imported Card components

// export const MessageDisplaySection = (): JSX.Element => {
//   const messages = [
//     {
//       id: 1,
//       type: "received",
//       avatar: "https://picsum.photos/32?random=1",
//       content:
//         "Still down for tomorrow night? 👀\nI've been thinking about it all week",
//       time: "8.46am",
//     },
//     {
//       id: 2,
//       type: "sent",
//       avatar: "https://picsum.photos/32?random=2",
//       content: "100%\nThinking to wear what you got for me 🙈",
//       time: "8.48 am",
//       hasReadReceipt: true,
//     },
//     {
//       id: 3,
//       type: "sent",
//       avatar: "https://picsum.photos/32?random=2",
//       isImage: true,
//       imageSrc: "https://picsum.photos/200/120?random=3",
//       time: "8.48 am",
//       hasReadReceipt: true,
//     },
//     {
//       id: 4,
//       type: "received",
//       avatar: "https://picsum.photos/32?random=1",
//       content: "Wow, you look amazing, I can't wait to see you.",
//       time: "8.54 am",
//     },
//     {
//       id: 5,
//       type: "sent",
//       avatar: "https://picsum.photos/32?random=2",
//       content:
//         "I really wish you could come over tonight. Its been such a long time, I want to hold you.",
//       time: "9.07 am",
//       hasReadReceipt: true,
//     },
//     {
//       id: 6,
//       type: "received",
//       avatar: "https://picsum.photos/32?random=1",
//       content: "Few hours, and I will be in your arms. Hold me all day then.",
//       time: "9.17 am",
//     },
//     {
//       id: 7,
//       type: "sent",
//       avatar: "https://picsum.photos/32?random=2",
//       content: "Yes, I miss you very much",
//       time: "9.20 am",
//       hasReadReceipt: true,
//     },
//     {
//       id: 8,
//       type: "received",
//       avatar: "https://picsum.photos/32?random=1",
//       content: "I miss you too 💕",
//       time: "9.25 am",
//     },
//   ];

//   return (
//    <Card className="w-full max-w-[95%] max-h-[95%] bg-[#faf7ff] rounded flex flex-col relative mx-auto">
//       <CardContent className="p-0">
//         {/* Chat Area */}
//         <div className="flex-1 w-full max-w-[490px] mx-auto px-4 py-4 overflow-y-auto space-y-4">
//           <Badge
//             variant="secondary"
//             className="mx-auto bg-white text-[#818181] rounded-[20px] h-[23px] px-2 py-1"
//           >
//             Today
//           </Badge>

//           {messages.map((message) => (
//             <div
//               key={message.id}
//               className={`flex items-start gap-2 max-w-[70%] ${
//                 message.type === "sent" ? "ml-auto flex-row-reverse" : ""
//               }`}
//             >
//               <Avatar className="w-8 h-8">
//                 <AvatarImage
//                   src={message.avatar}
//                   className="w-full h-full object-cover"
//                 />
//                 <AvatarFallback>U</AvatarFallback>
//               </Avatar>

//               {message.isImage ? (
//                 <div
//                   className="w-40 h-32 bg-cover bg-center bg-no-repeat rounded-md"
//                   style={{ backgroundImage: `url(${message.imageSrc})` }}
//                 />
//               ) : (
//                 <div
//                   className={`p-2 rounded-md text-xs [font-family:'Poppins',Helvetica] ${
//                     message.type === "sent"
//                       ? "bg-[#6c3b9f] text-white"
//                       : "bg-[#f6eeff] text-black"
//                   }`}
//                 >
//                   {message.content}
//                 </div>
//               )}

//               <div className="text-[10px] text-[#898989] mt-1 whitespace-nowrap">
//                 {message.time}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Input Bar */}
//         <div className="w-full max-w-[490px] mx-auto px-4 py-3 bg-[#c8bedd33] flex items-center gap-3 rounded-xl mb-4">
//           <Paperclip className="w-4 h-4 text-gray-600" />
//           <Gift className="w-4 h-4 text-gray-600" />
//           <div className="flex-1 relative bg-[#fcfaff] rounded-md">
//             <Input
//               placeholder="Type a message..."
//               className="w-full border-0 bg-transparent text-xs text-[#adadad] px-3 py-2 [font-family:'Poppins',Helvetica] focus-visible:ring-0"
//             />
//             <Mic className="absolute w-3.5 h-3.5 top-2.5 right-3 text-gray-600" />
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };



// components/sections/MessageDisplaySection.tsx



// "use client";

// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Paperclip, Gift, Mic } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";

// /**
//  * UIMessage model (frontend)
//  */
// type UIMessage = {
//   id: string;
//   serverId?: string;
//   senderId?: string;
//   type: "sent" | "received";
//   content?: string;
//   time: string;
//   isImage?: boolean;
//   imageSrc?: string;
//   hasReadReceipt?: boolean;
//   status?: "sending" | "sent" | "failed";
// };

// /* -------------------------
//    Replace with your backend endpoints in production.
//    ------------------------- */
// const FAKE_NETWORK_LATENCY = 300;

// async function fetchMessagesAPI(chatId: string, before?: string, limit = 20) {
//   return new Promise<{ messages: UIMessage[]; nextBefore?: string | null }>((resolve) => {
//     setTimeout(() => {
//       const base = before ? Number(before) : Date.now();
//       const messages: UIMessage[] = Array.from({ length: limit }).map((_, i) => {
//         const ts = base - (limit - i) * 60000;
//         const id = String(ts);
//         return {
//           id,
//           serverId: id,
//           type: i % 2 === 0 ? "received" : "sent",
//           content: `Mock message ${id}`,
//           time: new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
//           hasReadReceipt: i % 2 !== 0,
//         };
//       });
//       const nextBefore = String(base - limit * 60000);
//       resolve({ messages, nextBefore });
//     }, FAKE_NETWORK_LATENCY);
//   });
// }

// async function sendMessageAPI(chatId: string, payload: { content?: string; image?: File | null }) {
//   return new Promise<{ serverId: string; time: string }>((resolve, reject) => {
//     setTimeout(() => {
//       if (Math.random() < 0.03) return reject(new Error("Simulated network error"));
//       const serverId = String(Date.now());
//       const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
//       resolve({ serverId, time });
//     }, FAKE_NETWORK_LATENCY + 200);
//   });
// }

// async function markMessagesReadAPI(chatId: string, messageIds: string[]) {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve({ ok: true }), FAKE_NETWORK_LATENCY / 2);
//   });
// }

// /* -------------------------
//    Component implementation
//    ------------------------- */
// export const MessageDisplaySection = (): JSX.Element => {
//   const chatId = "1";
//   const [messages, setMessages] = useState<UIMessage[]>([]);
//   const [isLoadingInitial, setIsLoadingInitial] = useState(false);
//   const [isLoadingOlder, setIsLoadingOlder] = useState(false);
//   const [hasMoreOlder, setHasMoreOlder] = useState(true);
//   const [olderBefore, setOlderBefore] = useState<string | undefined>(undefined);
//   const [inputValue, setInputValue] = useState("");
//   const scrollRef = useRef<HTMLDivElement | null>(null);
//   const userScrolledUpRef = useRef(false);
//   const pendingReadIdsRef = useRef<Set<string>>(new Set());

//   function generateTempId() {
//     return `tmp-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
//   }

//   useEffect(() => {
//     let mounted = true;
//     setIsLoadingInitial(true);
//     fetchMessagesAPI(chatId).then((res) => {
//       if (!mounted) return;
//       setMessages(res.messages);
//       setOlderBefore(res.nextBefore || undefined);
//       setHasMoreOlder(Boolean(res.nextBefore));
//       setIsLoadingInitial(false);
//       requestAnimationFrame(() => {
//         const el = scrollRef.current;
//         if (el) el.scrollTop = el.scrollHeight;
//       });
//     });
//     return () => {
//       mounted = false;
//     };
//   }, [chatId]);

//   const scrollToBottom = useCallback(() => {
//     const el = scrollRef.current;
//     if (!el) return;
//     el.scrollTop = el.scrollHeight;
//     userScrolledUpRef.current = false;
//   }, []);

//   const loadOlderMessages = useCallback(async () => {
//     if (!hasMoreOlder || isLoadingOlder) return;
//     setIsLoadingOlder(true);
//     const el = scrollRef.current;
//     const prevScrollHeight = el?.scrollHeight ?? 0;
//     const prevScrollTop = el?.scrollTop ?? 0;
//     try {
//       const res = await fetchMessagesAPI(chatId, olderBefore);
//       setMessages((prev) => [...res.messages, ...prev]);
//       setOlderBefore(res.nextBefore || undefined);
//       setHasMoreOlder(Boolean(res.nextBefore));
//       requestAnimationFrame(() => {
//         if (el) {
//           const added = el.scrollHeight - prevScrollHeight;
//           el.scrollTop = prevScrollTop + added;
//         }
//       });
//     } finally {
//       setIsLoadingOlder(false);
//     }
//   }, [chatId, hasMoreOlder, isLoadingOlder, olderBefore]);

//   const flushPendingRead = useCallback(async () => {
//     const toMark = Array.from(pendingReadIdsRef.current);
//     if (!toMark.length) return;
//     try {
//       await markMessagesReadAPI(chatId, toMark);
//       setMessages((prev) => prev.map((m) => (toMark.includes(m.id) ? { ...m, hasReadReceipt: true } : m)));
//       pendingReadIdsRef.current.clear();
//     } catch (err) {
//       // ignore or retry
//     }
//   }, [chatId]);

//   const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
//     const target = e.currentTarget;
//     const nearTop = target.scrollTop <= 10;
//     const nearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 10;
//     if (nearTop && hasMoreOlder && !isLoadingOlder) {
//       loadOlderMessages();
//     }
//     userScrolledUpRef.current = !nearBottom;
//     if (nearBottom) flushPendingRead();
//   };

//   const onIncomingMessage = useCallback((incoming: UIMessage) => {
//     setMessages((prev) => [...prev, incoming]);
//     if (!userScrolledUpRef.current) {
//       requestAnimationFrame(() => scrollToBottom());
//       pendingReadIdsRef.current.add(incoming.id);
//       flushPendingRead();
//     } else {
//       pendingReadIdsRef.current.add(incoming.id);
//     }
//   }, [flushPendingRead, scrollToBottom]);

//   // Example simulated incoming messages (demo only). Remove when real sockets used.
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (Math.random() < 0.12) {
//         const incoming: UIMessage = {
//           id: String(Date.now()),
//           serverId: String(Date.now()),
//           type: "received",
//           content: "Auto incoming (demo) — " + new Date().toLocaleTimeString(),
//           time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
//         };
//         onIncomingMessage(incoming);
//       }
//     }, 3000);
//     return () => clearInterval(interval);
//   }, [onIncomingMessage]);

//   const sendMessage = useCallback(async (content?: string, imageFile?: File | null) => {
//     if (!content && !imageFile) return;
//     const tempId = generateTempId();
//     const optimistic: UIMessage = {
//       id: tempId,
//       type: "sent",
//       content,
//       isImage: Boolean(imageFile),
//       imageSrc: imageFile ? URL.createObjectURL(imageFile) : undefined,
//       time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
//       status: "sending",
//       hasReadReceipt: false,
//     };
//     setMessages((prev) => [...prev, optimistic]);
//     if (!userScrolledUpRef.current) requestAnimationFrame(() => scrollToBottom());

//     try {
//       const result = await sendMessageAPI(chatId, { content, image: imageFile ?? null });
//       setMessages((prev) =>
//         prev.map((m) => (m.id === tempId ? { ...m, serverId: result.serverId, status: "sent", time: result.time } : m))
//       );
//     } catch (err) {
//       setMessages((prev) => prev.map((m) => (m.id === tempId ? { ...m, status: "failed" } : m)));
//     }
//   }, [chatId, scrollToBottom]);

//   const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter" && inputValue.trim()) {
//       e.preventDefault();
//       sendMessage(inputValue.trim(), null);
//       setInputValue("");
//     }
//   };

//   const retrySend = async (msg: UIMessage) => {
//     if (msg.status !== "failed") return;
//     setMessages((prev) => prev.filter((m) => m.id !== msg.id));
//     await sendMessage(msg.content, msg.isImage ? undefined : undefined);
//   };

//   return (
//     <Card className="w-full max-w-[95%] bg-[#faf7ff] rounded flex flex-col relative mx-auto h-[70vh] md:h-[78vh] lg:h-[86vh]">
//       <CardContent className="p-2">
//         <div
//           ref={scrollRef}
//           onScroll={onScroll}
//           className="flex-1 w-full max-w-[490px] mx-auto px-4 py-4 overflow-y-auto space-y-4"
//           style={{ maxHeight: "calc(100vh - 260px)" }}
//         >
//           <Badge variant="secondary" className="mx-auto bg-white text-[#818181] rounded-[20px] h-[23px] px-2 py-1">Today</Badge>

//           {isLoadingInitial && <div className="text-center text-sm text-gray-400">Loading messages...</div>}

//           {messages.map((message) => (
//             <div key={message.id} className={`flex items-start gap-2 max-w-[70%] ${message.type === "sent" ? "ml-auto flex-row-reverse" : ""}`}>
//               <Avatar className="w-8 h-8">
//                 <AvatarImage src={message.isImage ? message.imageSrc ?? message.avatar : message.avatar} className="w-full h-full object-cover" />
//                 <AvatarFallback>U</AvatarFallback>
//               </Avatar>

//               {message.isImage ? (
//                 <div className="w-40 h-32 bg-cover bg-center bg-no-repeat rounded-md" style={{ backgroundImage: `url(${message.imageSrc})` }} />
//               ) : (
//                 <div className={`p-2 rounded-md text-xs [font-family:'Poppins',Helvetica] ${message.type === "sent" ? "bg-[#6c3b9f] text-white" : "bg-[#f6eeff] text-black"}`}>
//                   {message.content}
//                   {message.type === "sent" && (
//                     <div className="text-[10px] text-[#bbb] mt-1">
//                       {message.status === "sending" ? "Sending..." : message.status === "failed" ? "Failed. Tap to retry." : message.hasReadReceipt ? "Read" : "Sent"}
//                     </div>
//                   )}
//                 </div>
//               )}

//               <div className="text-[10px] text-[#898989] mt-1 whitespace-nowrap">{message.time}</div>

//               {message.status === "failed" && (
//                 <button onClick={() => retrySend(message)} className="ml-2 text-xs text-red-500 underline">Retry</button>
//               )}
//             </div>
//           ))}

//           {isLoadingOlder && <div className="text-center text-sm text-gray-400">Loading older messages...</div>}
//         </div>

//         <div className="w-full max-w-[490px] mx-auto px-4 py-3 bg-[#c8bedd33] flex items-center gap-3 rounded-xl mb-4">
//           <Paperclip className="w-4 h-4 text-gray-600" />
//           <Gift className="w-4 h-4 text-gray-600" />
//           <div className="flex-1 relative bg-[#fcfaff] rounded-md">
//             <Input
//               value={inputValue}
//               onChange={(e) => setInputValue(e.currentTarget.value)}
//               onKeyDown={onInputKeyDown}
//               placeholder="Type a message..."
//               className="w-full border-0 bg-transparent text-xs text-[#adadad] px-3 py-2 [font-family:'Poppins',Helvetica] focus-visible:ring-0"
//             />
//             <Mic className="absolute w-3.5 h-3.5 top-2.5 right-3 text-gray-600" />
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// /* -------------------------
//    BACKEND API CONTRACT (share with backend)
//    - GET /api/chats/:chatId/messages?before={cursor}&limit={n}
//    - POST /api/chats/:chatId/messages  (multipart for images)
//    - POST /api/chats/:chatId/read  { messageIds: [...] }
//    - Real-time: WebSocket or SSE; events message.created | message.updated | message.read
//    ------------------------- */


// components/sections/MessageDisplaySection.tsx



"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Paperclip, Gift, Mic } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

/**
 * UIMessage model (frontend)
 */
type UIMessage = {
  id: string;
  serverId?: string;
  senderId?: string;
  type: "sent" | "received";
  content?: string;
  time: string;
  isImage?: boolean;
  imageSrc?: string;
  hasReadReceipt?: boolean;
  status?: "sending" | "sent" | "failed";
};

/* -------------------------
   Replace with your backend endpoints in production.
   ------------------------- */
const FAKE_NETWORK_LATENCY = 300;

async function fetchMessagesAPI(chatId: string, before?: string, limit = 20) {
  return new Promise<{ messages: UIMessage[]; nextBefore?: string | null }>((resolve) => {
    setTimeout(() => {
      const base = before ? Number(before) : Date.now();
      const messages: UIMessage[] = Array.from({ length: limit }).map((_, i) => {
        const ts = base - (limit - i) * 60000;
        const id = String(ts);
        return {
          id,
          serverId: id,
          type: i % 2 === 0 ? "received" : "sent",
          content: `Mock message ${id}`,
          time: new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          hasReadReceipt: i % 2 !== 0,
        };
      });
      const nextBefore = String(base - limit * 60000);
      resolve({ messages, nextBefore });
    }, FAKE_NETWORK_LATENCY);
  });
}

async function sendMessageAPI(chatId: string, payload: { content?: string; image?: File | null }) {
  return new Promise<{ serverId: string; time: string }>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.03) return reject(new Error("Simulated network error"));
      const serverId = String(Date.now());
      const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      resolve({ serverId, time });
    }, FAKE_NETWORK_LATENCY + 200);
  });
}

async function markMessagesReadAPI(chatId: string, messageIds: string[]) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true }), FAKE_NETWORK_LATENCY / 2);
  });
}

/* -------------------------
   Component implementation
   ------------------------- */
export const MessageDisplaySection = (): JSX.Element => {
  const chatId = "1";
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [isLoadingInitial, setIsLoadingInitial] = useState(false);
  const [isLoadingOlder, setIsLoadingOlder] = useState(false);
  const [hasMoreOlder, setHasMoreOlder] = useState(true);
  const [olderBefore, setOlderBefore] = useState<string | undefined>(undefined);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const userScrolledUpRef = useRef(false);
  const pendingReadIdsRef = useRef<Set<string>>(new Set());

  function generateTempId() {
    return `tmp-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }

  useEffect(() => {
    let mounted = true;
    setIsLoadingInitial(true);
    fetchMessagesAPI(chatId).then((res) => {
      if (!mounted) return;
      setMessages(res.messages);
      setOlderBefore(res.nextBefore || undefined);
      setHasMoreOlder(Boolean(res.nextBefore));
      setIsLoadingInitial(false);
      requestAnimationFrame(() => {
        const el = scrollRef.current;
        if (el) el.scrollTop = el.scrollHeight;
      });
    });
    return () => {
      mounted = false;
    };
  }, [chatId]);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    userScrolledUpRef.current = false;
  }, []);

  const loadOlderMessages = useCallback(async () => {
    if (!hasMoreOlder || isLoadingOlder) return;
    setIsLoadingOlder(true);
    const el = scrollRef.current;
    const prevScrollHeight = el?.scrollHeight ?? 0;
    const prevScrollTop = el?.scrollTop ?? 0;
    try {
      const res = await fetchMessagesAPI(chatId, olderBefore);
      setMessages((prev) => [...res.messages, ...prev]);
      setOlderBefore(res.nextBefore || undefined);
      setHasMoreOlder(Boolean(res.nextBefore));
      requestAnimationFrame(() => {
        if (el) {
          const added = el.scrollHeight - prevScrollHeight;
          el.scrollTop = prevScrollTop + added;
        }
      });
    } finally {
      setIsLoadingOlder(false);
    }
  }, [chatId, hasMoreOlder, isLoadingOlder, olderBefore]);

  const flushPendingRead = useCallback(async () => {
    const toMark = Array.from(pendingReadIdsRef.current);
    if (!toMark.length) return;
    try {
      await markMessagesReadAPI(chatId, toMark);
      setMessages((prev) => prev.map((m) => (toMark.includes(m.id) ? { ...m, hasReadReceipt: true } : m)));
      pendingReadIdsRef.current.clear();
    } catch (err) {
      // ignore or retry
    }
  }, [chatId]);

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const nearTop = target.scrollTop <= 10;
    const nearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 10;
    if (nearTop && hasMoreOlder && !isLoadingOlder) {
      loadOlderMessages();
    }
    userScrolledUpRef.current = !nearBottom;
    if (nearBottom) flushPendingRead();
  };

  const onIncomingMessage = useCallback(
    (incoming: UIMessage) => {
      setMessages((prev) => [...prev, incoming]);
      if (!userScrolledUpRef.current) {
        requestAnimationFrame(() => scrollToBottom());
        pendingReadIdsRef.current.add(incoming.id);
        flushPendingRead();
      } else {
        pendingReadIdsRef.current.add(incoming.id);
      }
    },
    [flushPendingRead, scrollToBottom]
  );

  // Example simulated incoming messages (demo only). Remove when real sockets used.
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.12) {
        const incoming: UIMessage = {
          id: String(Date.now()),
          serverId: String(Date.now()),
          type: "received",
          content: "Auto incoming (demo) — " + new Date().toLocaleTimeString(),
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        onIncomingMessage(incoming);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [onIncomingMessage]);

  const sendMessage = useCallback(
    async (content?: string, imageFile?: File | null) => {
      if (!content && !imageFile) return;
      const tempId = generateTempId();
      const optimistic: UIMessage = {
        id: tempId,
        type: "sent",
        content,
        isImage: Boolean(imageFile),
        imageSrc: imageFile ? URL.createObjectURL(imageFile) : undefined,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        status: "sending",
        hasReadReceipt: false,
      };
      setMessages((prev) => [...prev, optimistic]);
      if (!userScrolledUpRef.current) requestAnimationFrame(() => scrollToBottom());

      try {
        const result = await sendMessageAPI(chatId, { content, image: imageFile ?? null });
        setMessages((prev) =>
          prev.map((m) => (m.id === tempId ? { ...m, serverId: result.serverId, status: "sent", time: result.time } : m))
        );
      } catch (err) {
        setMessages((prev) => prev.map((m) => (m.id === tempId ? { ...m, status: "failed" } : m)));
      }
    },
    [chatId, scrollToBottom]
  );

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      sendMessage(inputValue.trim(), null);
      setInputValue("");
    }
  };

  const retrySend = async (msg: UIMessage) => {
    if (msg.status !== "failed") return;
    setMessages((prev) => prev.filter((m) => m.id !== msg.id));
    await sendMessage(msg.content, msg.isImage ? undefined : undefined);
  };

  return (
    <Card className="w-full max-w-[95%] bg-[#faf7ff] rounded flex flex-col relative mx-auto h-[70vh] md:h-[78vh] lg:h-[86vh]">
      {/* make CardContent a column so scroll area grows and input stays at bottom */}
      <CardContent className="p-2 flex flex-col h-full">
        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="flex-1 w-full max-w-[490px] mx-auto px-4 py-4 overflow-y-auto space-y-4"
          style={{ maxHeight: "100%" }}
        >
          <Badge variant="secondary" className="mx-auto bg-white text-[#818181] rounded-[20px] h-[23px] px-2 py-1">
            Today
          </Badge>

          {isLoadingInitial && <div className="text-center text-sm text-gray-400">Loading messages...</div>}

          {messages.map((message) => (
            <div key={message.id} className={`flex items-start gap-2 max-w-[70%] ${message.type === "sent" ? "ml-auto flex-row-reverse" : ""}`}>
              <Avatar className="w-8 h-8">
                <AvatarImage src={message.isImage ? message.imageSrc ?? message.avatar : message.avatar} className="w-full h-full object-cover" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>

              {message.isImage ? (
                <div className="w-40 h-32 bg-cover bg-center bg-no-repeat rounded-md" style={{ backgroundImage: `url(${message.imageSrc})` }} />
              ) : (
                <div className={`p-2 rounded-md text-xs [font-family:'Poppins',Helvetica] ${message.type === "sent" ? "bg-[#6c3b9f] text-white" : "bg-[#f6eeff] text-black"}`}>
                  {message.content}
                  {message.type === "sent" && (
                    <div className="text-[10px] text-[#bbb] mt-1">
                      {message.status === "sending" ? "Sending..." : message.status === "failed" ? "Failed. Tap to retry." : message.hasReadReceipt ? "Read" : "Sent"}
                    </div>
                  )}
                </div>
              )}

              <div className="text-[10px] text-[#898989] mt-1 whitespace-nowrap">{message.time}</div>

              {message.status === "failed" && (
                <button onClick={() => retrySend(message)} className="ml-2 text-xs text-red-500 underline">
                  Retry
                </button>
              )}
            </div>
          ))}

          {isLoadingOlder && <div className="text-center text-sm text-gray-400">Loading older messages...</div>}
        </div>

        {/* input - anchored to bottom; made slightly lower visually via mt and padding */}
        <div className="w-full max-w-[490px] mx-auto px-4 py-4 bg-[#c8bedd33] flex items-center gap-3 rounded-xl mt-3">
          <Paperclip className="w-4 h-4 text-gray-600" />
          <Gift className="w-4 h-4 text-gray-600" />
          <div className="flex-1 relative bg-[#fcfaff] rounded-md">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.currentTarget.value)}
              onKeyDown={onInputKeyDown}
              placeholder="Type a message..."
              className="w-full border-0 bg-transparent text-xs text-[#adadad] px-3 py-3 [font-family:'Poppins',Helvetica] focus-visible:ring-0"
            />
            <Mic className="absolute w-3.5 h-3.5 top-3 right-3 text-gray-600" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

/* -------------------------
   BACKEND API CONTRACT (share with backend)
   - GET /api/chats/:chatId/messages?before={cursor}&limit={n}
   - POST /api/chats/:chatId/messages  (multipart for images)
   - POST /api/chats/:chatId/read  { messageIds: [...] }
   - Real-time: WebSocket or SSE; events message.created | message.updated | message.read
   ------------------------- */
