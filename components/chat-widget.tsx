"use client"

import { useState } from "react"
import { MessageCircle, X } from "lucide-react"

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50 group">
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-lg bg-[#1a3a5c] px-3 py-1.5 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none">
          Chat with us
          <div className="absolute -bottom-1 right-4 h-2 w-2 rotate-45 bg-[#1a3a5c]" />
        </div>
        <div className="absolute -top-2 -left-16 rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-[#1a3a5c] shadow-sm">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Online
          </span>
        </div>
        
        <button
          onClick={() => setIsOpen(true)}
          className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#1a3a5c] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl animate-in fade-in slide-in-from-bottom-4 ${isOpen ? "hidden" : ""}`}
          aria-label="Open chat"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full border border-white bg-emerald-500" />
        </button>
      </div>

      {/* Chat Panel with Iframe */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute -top-3 -right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-lg transition-colors hover:bg-gray-100 hover:text-gray-900"
            aria-label="Close chat"
          >
            <X className="h-4 w-4" />
          </button>
          
          {/* Iframe Container */}
          <div className="w-[calc(100vw-1.5rem)] max-w-[500px] overflow-hidden rounded-2xl shadow-2xl">
            <iframe
              src="https://www.lawtte.ai/law-firms/sharonlwigle/widget"
              allow="microphone https://www.lawtte.ai; autoplay; clipboard-write"
              className="block h-[min(75vh,688px)] w-full border-0 rounded-2xl"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Legal Assistant Chat"
            />
          </div>
        </div>
      )}
    </>
  )
}
