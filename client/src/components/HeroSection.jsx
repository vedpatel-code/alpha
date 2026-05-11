import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import { useLocation } from "react-router-dom";

import ChatInput from "./ChatInput";
import QuickActions from "./QuickActions";
import ChatMessage from "./ChatMessage";

const HeroSection = ({
  chats,
  setChats,
  currentChatId,
  createNewChat,
}) => {
  const [loading, setLoading] =
    useState(false);

  const messagesEndRef =
    useRef(null);

  const location =
    useLocation();

  // Current Chat
  const currentChat =
    chats.find(
      (chat) =>
        chat.id === currentChatId
    );

  // Auto Scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView(
      {
        behavior: "smooth",
      }
    );
  }, [currentChat?.messages, loading]);

  // Send Message
  const handleSendMessage =
    async (text) => {
      if (!text.trim()) return;

      let activeChatId =
        currentChatId;

      // Create Chat Automatically
      if (!activeChatId) {
        activeChatId =
          createNewChat();
      }

      const userMessage = {
        id: Date.now(),
        role: "user",
        content: text,
        createdAt:
          new Date().toISOString(),
      };

      // Add User Message
      setChats((prevChats) =>
        prevChats.map((chat) => {
          if (
            chat.id ===
            activeChatId
          ) {
            return {
              ...chat,

              title:
                chat.messages
                  .length === 0
                  ? text.slice(
                      0,
                      40
                    )
                  : chat.title,

              messages: [
                ...chat.messages,
                userMessage,
              ],
            };
          }

          return chat;
        })
      );

      try {
        setLoading(true);

        const response =
          await fetch(
            "http://localhost:5000/api/chat",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                message: text,
              }),
            }
          );

        const data =
          await response.json();

        const aiMessage = {
          id: Date.now() + 1,
          role: "assistant",
          content:
            data.reply ||
            "No response from AI.",
          createdAt:
            new Date().toISOString(),
        };

        setChats((prevChats) =>
          prevChats.map((chat) => {
            if (
              chat.id ===
              activeChatId
            ) {
              return {
                ...chat,

                messages: [
                  ...chat.messages,
                  aiMessage,
                ],
              };
            }

            return chat;
          })
        );
      } catch (error) {
        console.error(error);

        const errorMessage = {
          id: Date.now() + 2,
          role: "assistant",
          content:
            "Something went wrong.",
          createdAt:
            new Date().toISOString(),
        };

        setChats((prevChats) =>
          prevChats.map((chat) => {
            if (
              chat.id ===
              activeChatId
            ) {
              return {
                ...chat,

                messages: [
                  ...chat.messages,
                  errorMessage,
                ],
              };
            }

            return chat;
          })
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="flex-1 flex flex-col bg-[#050505] text-white relative overflow-hidden h-screen">
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[140px]" />

      {/* Landing Page */}
      {location.pathname ===
        "/" && (
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-5xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 mb-8">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

              <span className="text-sm text-cyan-300">
                AI Powered Assistant
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight tracking-tight">
              Meet{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
                Alpha
              </span>
            </h1>

            <p className="mt-8 text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Your futuristic AI assistant for coding,
              creativity, productivity, and intelligent
              conversations.
            </p>
          </div>

          {/* Input */}
          <div className="w-full max-w-4xl mt-12">
            <QuickActions />

            <div className="mt-6">
              <ChatInput
                onSend={
                  handleSendMessage
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* Chat Screen */}
      {location.pathname.startsWith(
        "/chat"
      ) &&
        currentChatId &&
        currentChat && (
          <div className="flex flex-col flex-1 relative z-10 overflow-hidden">
            {/* Header */}
            <div className="sticky top-0 z-20 border-b border-white/10 bg-black/40 backdrop-blur-2xl">
              <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <div>
                  <h1 className="text-lg font-semibold truncate">
                    {
                      currentChat.title
                    }
                  </h1>

                  <p className="text-sm text-gray-400 mt-1">
                    Alpha AI Assistant
                  </p>
                </div>

                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto scroll-smooth">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
                {/* Empty */}
                {currentChat
                  ?.messages
                  ?.length ===
                  0 && (
                  <div className="h-[70vh] flex flex-col items-center justify-center text-center">
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-cyan-500/20 mb-8">
                      <h1 className="text-4xl font-black">
                        A
                      </h1>
                    </div>

                    <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      New Chat
                    </h1>

                    <p className="text-gray-400 mt-4 max-w-md leading-relaxed">
                      Ask anything. Generate code,
                      brainstorm ideas, solve problems,
                      and create faster with Alpha AI.
                    </p>
                  </div>
                )}

                {/* Messages */}
                {currentChat?.messages?.map(
                  (msg) => (
                    <ChatMessage
                      key={msg.id}
                      role={
                        msg.role
                      }
                      content={
                        msg.content
                      }
                    />
                  )
                )}

                {/* Loading */}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-white/[0.04] border border-white/10 backdrop-blur-xl rounded-3xl px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />

                        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]" />

                        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Ref */}
                <div
                  ref={
                    messagesEndRef
                  }
                />
              </div>
            </div>

            {/* Bottom Input */}
            <div className="sticky bottom-0 border-t border-white/10 bg-black/40 backdrop-blur-2xl">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
                <ChatInput
                  onSend={
                    handleSendMessage
                  }
                />
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default HeroSection;