import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Plus,
  Mic,
  ArrowUp,
  Image,
  Upload,
  Search,
  Sparkles,
  FileText,
  X,
} from "lucide-react";

const ChatInput = ({
  onSend,
  loading,
}) => {
  const [input, setInput] =
    useState("");

  const [showMenu, setShowMenu] =
    useState(false);

  const textareaRef =
    useRef(null);

  const menuRef = useRef(null);

  const fileInputRef =
    useRef(null);

  const imageInputRef =
    useRef(null);

  // Auto Resize
  useEffect(() => {
    const textarea =
      textareaRef.current;

    if (!textarea) return;

    textarea.style.height =
      "auto";

    textarea.style.height = `${Math.min(
      textarea.scrollHeight,
      220
    )}px`;
  }, [input]);

  // Close menu outside click
  useEffect(() => {
    const handleClickOutside = (
      event
    ) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(
          event.target
        )
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Send Message
  const handleSend = () => {
    if (
      !input.trim() ||
      loading
    )
      return;

    onSend(input.trim());

    setInput("");

    textareaRef.current.style.height =
      "auto";
  };

  // File Upload
  const handleFileUpload = (
    event
  ) => {
    const file =
      event.target.files[0];

    if (!file) return;

    console.log(
      "Uploaded File:",
      file
    );

    setShowMenu(false);
  };

  // Image Upload
  const handleImageUpload = (
    event
  ) => {
    const file =
      event.target.files[0];

    if (!file) return;

    console.log(
      "Uploaded Image:",
      file
    );

    setShowMenu(false);
  };

  const features = [
    {
      icon: Upload,
      title: "Upload File",
      desc: "PDF, DOCX, TXT",
      action: () =>
        fileInputRef.current.click(),
    },
    {
      icon: Image,
      title: "Upload Photos",
      desc: "Images & Screenshots",
      action: () =>
        imageInputRef.current.click(),
    },
    {
      icon: Sparkles,
      title: "Generate Image",
      desc: "AI Image Creation",
      action: () =>
        console.log(
          "Generate Image"
        ),
    },
    {
      icon: Search,
      title: "Deep Search",
      desc: "Advanced AI Search",
      action: () =>
        console.log(
          "Deep Search"
        ),
    },
    {
      icon: FileText,
      title: "Analyze Document",
      desc: "Summarize Files",
      action: () =>
        console.log(
          "Analyze Document"
        ),
    },
  ];

  return (
    <div className="sticky bottom-0 z-30 w-full to-transparent pt-6 pb-4 sm:pb-6">
      <div className="max-w-4xl mx-auto px-3 sm:px-4">
        <div
          className="
            relative
            overflow-visible
            rounded-[28px]
            border
            border-white/10
            bg-white/[0.05]
            backdrop-blur-2xl
            shadow-[0_0_40px_rgba(0,0,0,0.35)]
          "
        >
          {/* Hidden Inputs */}
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={
              handleFileUpload
            }
          />

          <input
            type="file"
            accept="image/*"
            ref={imageInputRef}
            className="hidden"
            onChange={
              handleImageUpload
            }
          />

          {/* Glow Layer */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />

          {/* Advanced Menu */}
          {showMenu && (
            <div
              ref={menuRef}
              className="
                absolute
                bottom-[90px]
                left-0
                z-50
                w-[320px]
                rounded-3xl
                border
                border-white/10
                bg-[#0b0b0b]/95
                backdrop-blur-2xl
                shadow-2xl
                p-3
                animate-[fadeIn_.2s_ease]
              "
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3 px-2">
                <h3 className="text-sm font-semibold text-white">
                  Advanced Tools
                </h3>

                <button
                  onClick={() =>
                    setShowMenu(false)
                  }
                  className="
                    p-1
                    rounded-lg
                    hover:bg-white/10
                    text-gray-400
                    hover:text-white
                    transition
                  "
                >
                  <X size={16} />
                </button>
              </div>

              {/* Features */}
              <div className="space-y-2">
                {features.map(
                  (
                    feature,
                    index
                  ) => {
                    const Icon =
                      feature.icon;

                    return (
                      <button
                        key={index}
                        onClick={
                          feature.action
                        }
                        className="
                          w-full
                          flex
                          items-center
                          gap-4
                          rounded-2xl
                          p-3
                          hover:bg-white/10
                          transition-all
                          duration-300
                          group
                        "
                      >
                        <div
                          className="
                            w-11
                            h-11
                            rounded-xl
                            bg-white/5
                            flex
                            items-center
                            justify-center
                            text-cyan-400
                            group-hover:scale-110
                            transition
                          "
                        >
                          <Icon size={20} />
                        </div>

                        <div className="text-left">
                          <p className="text-sm text-white font-medium">
                            {feature.title}
                          </p>

                          <p className="text-xs text-gray-400">
                            {feature.desc}
                          </p>
                        </div>
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="relative z-10 flex items-end gap-3 px-4 sm:px-5 py-4">
            {/* Plus Button */}
            <button
              onClick={() =>
                setShowMenu(
                  !showMenu
                )
              }
              className="
                mb-1
                flex-shrink-0
                rounded-xl
                p-2
                text-gray-400
                hover:bg-white/10
                hover:text-white
                transition-all
              "
            >
              <Plus size={20} />
            </button>

            {/* Textarea */}
            <div className="flex-1">
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                disabled={loading}
                placeholder="Ask Anything..."
                onChange={(e) =>
                  setInput(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {
                  if (
                    e.key ===
                      "Enter" &&
                    !e.shiftKey
                  ) {
                    e.preventDefault();

                    handleSend();
                  }
                }}
                className="
                  w-full
                  resize-none
                  border-0
                  bg-transparent
                  text-white
                  placeholder:text-gray-500
                  outline-none
                  text-sm
                  sm:text-[15px]
                  leading-relaxed
                  max-h-[220px]
                  overflow-y-auto
                  scrollbar-thin
                  scrollbar-thumb-white/10
                  scrollbar-track-transparent
                "
              />
            </div>

            {/* Mic */}
            <button
              className="
                mb-1
                flex-shrink-0
                rounded-xl
                p-2
                text-gray-400
                hover:bg-white/10
                hover:text-white
                transition-all
              "
            >
              <Mic size={20} />
            </button>

            {/* Send */}
            <button
              onClick={handleSend}
              disabled={
                !input.trim() ||
                loading
              }
              className={`
                flex-shrink-0
                w-11
                h-11
                rounded-2xl
                flex
                items-center
                justify-center
                transition-all
                duration-300

                ${
                  input.trim()
                    ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 hover:scale-105 active:scale-95"
                    : "bg-white/5 text-gray-500 cursor-not-allowed"
                }
              `}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <ArrowUp size={20} />
              )}
            </button>
          </div>

          {/* Bottom Hint */}
          <div className="px-5 pb-3 text-[11px] text-gray-200 flex items-center justify-between">
            <span>
              Alpha can make
              mistakes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;