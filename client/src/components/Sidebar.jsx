
import React, {
  useRef,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  Search,
  PenLine,
  Globe,
  Plus,
  Folder,
  ChevronDown,
  Ellipsis,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Menu,
  Check,
  Trash2,
} from "lucide-react";

import {
  UserButton,
  SignedIn,
  SignedOut,
  SignInButton,
  useUser,
} from "@clerk/clerk-react";

const Sidebar = ({
  chats,
  setChats,
  currentChatId,
  setCurrentChatId,
  createNewChat,
}) => {
  const navigate =
    useNavigate();

  const [mobileOpen,
    setMobileOpen] =
    useState(false);

  const [collapsed,
    setCollapsed] =
    useState(false);

  const [menuOpen,
    setMenuOpen] =
    useState(null);

  const [editingIndex,
    setEditingIndex] =
    useState(null);

  const [editedText,
    setEditedText] =
    useState("");

  const { user } =
    useUser();

  const timerRef =
    useRef(null);

  const longPressTriggered =
    useRef(false);

  // Create Chat
  const handleCreateChat =
    () => {
      const newId =
        createNewChat();

      setCurrentChatId(newId);

      navigate(
        `/chat/${newId}`
      );

      setMobileOpen(false);
    };

  // Open Chat
  const handleOpenChat =
    (chatId) => {
      setCurrentChatId(
        chatId
      );

      navigate(
        `/chat/${chatId}`
      );

      setMobileOpen(false);
    };

  // Delete Chat
  const handleDelete = (
    index
  ) => {
    const updatedChats =
      chats.filter(
        (_, i) => i !== index
      );

    const deletedChat =
      chats[index];

    setChats(updatedChats);

    // If current deleted
    if (
      deletedChat?.id ===
      currentChatId
    ) {
      if (
        updatedChats.length > 0
      ) {
        const nextChat =
          updatedChats[0];

        setCurrentChatId(
          nextChat.id
        );

        navigate(
          `/chat/${nextChat.id}`
        );
      } else {
        setCurrentChatId(
          null
        );

        navigate("/");
      }
    }
  };

  // Rename Chat
  const handleRename = (
    index,
    text
  ) => {
    setEditingIndex(index);

    setEditedText(text);

    setMenuOpen(null);
  };

  // Save Rename
  const handleSaveRename = (
    index
  ) => {
    const updatedChats =
      chats.map((chat, i) => {
        if (i === index) {
          return {
            ...chat,
            title:
              editedText ||
              "New Chat",
          };
        }

        return chat;
      });

    setChats(updatedChats);

    setEditingIndex(null);
  };

  // Long Press Mobile
  const handleTouchStart = (
    i
  ) => {
    longPressTriggered.current =
      false;

    timerRef.current =
      setTimeout(() => {
        longPressTriggered.current =
          true;

        setMenuOpen(i);
      }, 600);
  };

  const handleTouchEnd = (
    chat
  ) => {
    clearTimeout(
      timerRef.current
    );

    if (
      !longPressTriggered.current
    ) {
      handleOpenChat(
        chat.id
      );
    }
  };

  return (
    <div className="select-none">
      {/* Mobile Menu */}
      <button
        onClick={() =>
          setMobileOpen(true)
        }
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/10"
      >
        <Menu
          size={22}
          className="text-white"
        />
      </button>

      {/* Overlay */}
      <div
        onClick={() =>
          setMobileOpen(false)
        }
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative top-0 left-0 z-50 h-screen bg-black border-r border-white/10 flex flex-col transition-all duration-300
        
        ${
          collapsed
            ? "w-[90px]"
            : "w-[290px]"
        }

        ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Top */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <h1 className="text-xl font-bold text-white">
                A
              </h1>
            </div>

            {!collapsed && (
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Alpha
                </h1>

                <p className="text-xs text-gray-400">
                  AI Assistant
                </p>
              </div>
            )}
          </div>

          {/* Desktop Toggle */}
          <button
            onClick={() =>
              setCollapsed(
                !collapsed
              )
            }
            className="hidden lg:flex p-2 rounded-xl hover:bg-white/10 transition-all"
          >
            {collapsed ? (
              <PanelLeftOpen
                size={20}
              />
            ) : (
              <PanelLeftClose
                size={20}
              />
            )}
          </button>

          {/* Mobile Close */}
          <button
            onClick={() =>
              setMobileOpen(false)
            }
            className="lg:hidden p-2 rounded-xl hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        {/* New Chat */}
        <div className="px-4 mt-2">
          <button
            onClick={
              handleCreateChat
            }
            className="w-full flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 rounded-2xl px-4 py-3 transition-all shadow-lg shadow-cyan-500/20"
          >
            <PenLine size={18} />

            {!collapsed && (
              <span className="font-medium">
                New Chat
              </span>
            )}
          </button>
        </div>

        {/* Menu */}
        <div className="mt-6 px-4 space-y-2">
          {[
            {
              icon: (
                <Search size={18} />
              ),
              label:
                "Search Chats",
            },
            {
              icon: (
                <Globe size={18} />
              ),
              label:
                "Explore AI",
            },
          ].map((item, i) => (
            <button
              key={i}
              className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-white/10 px-3 py-3 rounded-xl transition-all w-full"
            >
              {item.icon}

              {!collapsed &&
                item.label}
            </button>
          ))}
        </div>

        {/* Chats */}
        <div className="mt-8 flex-1 overflow-y-auto px-4">
          {!collapsed && (
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm text-gray-400 font-semibold">
                Chats
              </h2>

              <button
                onClick={
                  handleCreateChat
                }
                className="p-2 rounded-lg hover:bg-white/10"
              >
                <Plus size={16} />
              </button>
            </div>
          )}

          {/* Workspace */}
          <button className="flex items-center gap-3 px-3 py-3 rounded-2xl bg-white/5 hover:bg-white/10 w-full border border-white/5 mb-4">
            <Folder size={18} />

            {!collapsed &&
              "Alpha Workspace"}
          </button>

          {/* Chat List */}
          {!collapsed && (
            <div className="space-y-2">
              {chats.map(
                (chat, i) => (
                  <div
                    key={chat.id}
                    className="relative group"
                    onContextMenu={(
                      e
                    ) => {
                      e.preventDefault();

                      setMenuOpen(
                        menuOpen ===
                          i
                          ? null
                          : i
                      );
                    }}
                    onTouchStart={() =>
                      handleTouchStart(
                        i
                      )
                    }
                    onTouchEnd={() =>
                      handleTouchEnd(
                        chat
                      )
                    }
                  >
                    {/* Rename */}
                    {editingIndex ===
                    i ? (
                      <div className="flex items-center gap-2">
                        <input
                          value={
                            editedText
                          }
                          onChange={(
                            e
                          ) =>
                            setEditedText(
                              e
                                .target
                                .value
                            )
                          }
                          onKeyDown={(
                            e
                          ) => {
                            if (
                              e.key ===
                              "Enter"
                            ) {
                              handleSaveRename(
                                i
                              );
                            }
                          }}
                          className="w-full bg-white/10 border border-white/10 px-3 py-2 rounded-xl text-sm outline-none"
                          autoFocus
                        />

                        <button
                          onClick={() =>
                            handleSaveRename(
                              i
                            )
                          }
                          className="text-green-400"
                        >
                          <Check
                            size={
                              16
                            }
                          />
                        </button>
                      </div>
                    ) : (
                      <>
                        {/* Chat Button */}
                        <button
                          onClick={() =>
                            handleOpenChat(
                              chat.id
                            )
                          }
                          className={`w-full flex items-center justify-between px-3 py-3 rounded-2xl text-sm transition-all
        
                          ${
                            currentChatId ===
                            chat.id
                              ? "bg-white/10 text-white border border-cyan-500/30"
                              : "text-gray-300 hover:text-white hover:bg-white/10"
                          }`}
                        >
                          <span className="truncate">
                            {
                              chat.title
                            }
                          </span>

                          <button
                            onClick={(
                              e
                            ) => {
                              e.stopPropagation();

                              setMenuOpen(
                                menuOpen ===
                                  i
                                  ? null
                                  : i
                              );
                            }}
                            className="opacity-0 group-hover:opacity-100 transition-all"
                          >
                            <Ellipsis
                              size={
                                16
                              }
                            />
                          </button>
                        </button>

                        {/* Dropdown */}
                        {menuOpen ===
                          i && (
                          <div className="absolute right-0 top-12 w-36 bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50">
                            <button
                              onClick={() =>
                                handleRename(
                                  i,
                                  chat.title
                                )
                              }
                              className="w-full text-left px-4 py-3 hover:bg-white/10 text-sm"
                            >
                              Rename
                            </button>

                            <button
                              onClick={() => {
                                handleDelete(
                                  i
                                );

                                setMenuOpen(
                                  null
                                );
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-white/10 text-red-400 text-sm flex items-center gap-2"
                            >
                              <Trash2
                                size={
                                  14
                                }
                              />
                              Delete
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )
              )}
            </div>
          )}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 p-4">
          <SignedIn>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox:
                        "w-10 h-10",
                    },
                  }}
                />

                {!collapsed && (
                  <div>
                    <h3 className="font-medium text-white">
                      {user?.fullName ||
                        "User"}
                    </h3>

                    <p className="text-sm text-gray-400 truncate max-w-[140px]">
                      {
                        user
                          ?.primaryEmailAddress
                          ?.emailAddress
                      }
                    </p>
                  </div>
                )}
              </div>

              {!collapsed && (
                <ChevronDown
                  className="text-gray-400"
                  size={18}
                />
              )}
            </div>
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-white py-3 rounded-2xl font-medium transition-all">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;