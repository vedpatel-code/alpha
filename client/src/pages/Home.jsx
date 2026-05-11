import React, { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import Sidebar from "../components/Sidebar";
import HeroSection from "../components/HeroSection";

const Home = () => {
  const navigate = useNavigate();
  const { chatId } = useParams();

  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // INITIAL LOAD
  // =========================
  useEffect(() => {
    try {
      // Get chats from localStorage
      const savedChats =
        JSON.parse(localStorage.getItem("alpha_chats")) || [];

      let updatedChats = [...savedChats];
      let activeChat = null;

      // =========================
      // FIND CHAT FROM URL
      // =========================
      if (chatId) {
        activeChat = updatedChats.find(
          (chat) => String(chat.id) === String(chatId)
        );
      }

      // =========================
      // CREATE NEW CHAT
      // =========================
      if (!activeChat) {
        activeChat = {
          id: Date.now(),
          title: "New Chat",
          messages: [],
          createdAt: new Date().toISOString(),
        };

        updatedChats.unshift(activeChat);

        localStorage.setItem(
          "alpha_chats",
          JSON.stringify(updatedChats)
        );

        navigate(`/chat/${activeChat.id}`, {
          replace: true,
        });
      }

      setChats(updatedChats);
      setCurrentChatId(activeChat.id);
    } catch (error) {
      console.error("HOME ERROR:", error);
    } finally {
      setLoading(false);
    }
  }, [chatId, navigate]);

  // =========================
  // SAVE CHATS
  // =========================
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        "alpha_chats",
        JSON.stringify(chats)
      );
    }
  }, [chats, loading]);

  // =========================
  // CREATE NEW CHAT
  // =========================
  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
      messages: [],
      createdAt: new Date().toISOString(),
    };

    const updatedChats = [newChat, ...chats];

    setChats(updatedChats);
    setCurrentChatId(newChat.id);

    navigate(`/chat/${newChat.id}`);

    return newChat.id;
  };

  // =========================
  // LOADING SCREEN
  // =========================
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        <div className="text-cyan-400 text-lg animate-pulse">
          Loading Alpha...
        </div>
      </div>
    );
  }

  // =========================
  // UI
  // =========================
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      
      {/* Sidebar */}
      <Sidebar
        chats={chats}
        setChats={setChats}
        currentChatId={currentChatId}
        setCurrentChatId={setCurrentChatId}
        createNewChat={createNewChat}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <HeroSection
          chats={chats}
          setChats={setChats}
          currentChatId={currentChatId}
          createNewChat={createNewChat}
        />
      </main>

    </div>
  );
};

export default Home;