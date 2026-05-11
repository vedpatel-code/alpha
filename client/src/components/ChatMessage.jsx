import React from "react";

import ReactMarkdown from "react-markdown";

import remarkGfm from "remark-gfm";

const ChatMessage = ({
  role,
  content,
}) => {
  return (
    <div
      className={`w-full flex ${
        role === "user"
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`
          relative
          group
          
          max-w-full
          sm:max-w-[90%]
          lg:max-w-4xl
          
          rounded-[28px]
          px-5
          sm:px-6
          py-4
          
          backdrop-blur-2xl
          border
          shadow-2xl
          
          transition-all
          duration-300
          
          overflow-hidden
          
          ${
            role === "user"
              ? `
                bg-gradient-to-br
                from-cyan-500
                via-blue-500
                to-cyan-600
                
                text-white
                
                border-cyan-400/20
                
                shadow-cyan-500/20
              `
              : `
                bg-white/[0.04]
                
                border-white/10
                
                text-gray-200
                
                hover:bg-white/[0.06]
              `
          }
        `}
      >
        {/* Glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 pointer-events-none" />

        {/* Assistant */}
        {role === "assistant" ? (
          <div
            className="
              prose
              prose-invert
              
              prose-sm
              sm:prose-base
              
              max-w-none
              
              break-words
              
              prose-headings:text-white
              prose-p:text-gray-200
              prose-strong:text-white
              prose-li:text-gray-300
              prose-a:text-cyan-400
              
              prose-code:text-cyan-300
              prose-code:before:hidden
              prose-code:after:hidden
              
              prose-pre:bg-black/40
              prose-pre:border
              prose-pre:border-white/10
              prose-pre:rounded-2xl
              prose-pre:overflow-x-auto
              prose-pre:p-0
              
              prose-table:block
              prose-table:overflow-x-auto
              
              prose-th:text-white
              prose-td:text-gray-300
              
              prose-img:rounded-2xl
              prose-img:max-w-full
            "
          >
            <ReactMarkdown
              remarkPlugins={[
                remarkGfm,
              ]}
              components={{
                code({
                  inline,
                  className,
                  children,
                  ...props
                }) {
                  return !inline ? (
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b]">
                      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-black/30">
                        <div className="w-3 h-3 rounded-full bg-red-500" />

                        <div className="w-3 h-3 rounded-full bg-yellow-500" />

                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>

                      <pre className="overflow-x-auto p-4">
                        <code
                          className={
                            className
                          }
                          {...props}
                        >
                          {
                            children
                          }
                        </code>
                      </pre>
                    </div>
                  ) : (
                    <code
                      className="
                        px-1.5
                        py-0.5
                        rounded-md
                        bg-cyan-500/10
                        text-cyan-300
                        text-[0.95em]
                        break-all
                      "
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },

                table({
                  children,
                }) {
                  return (
                    <div className="overflow-x-auto rounded-2xl border border-white/10">
                      <table className="w-full">
                        {children}
                      </table>
                    </div>
                  );
                },
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        ) : (
          <p
            className="
              whitespace-pre-wrap
              break-words
              
              text-sm
              sm:text-base
              
              leading-7
            "
          >
            {content}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;