import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export function LiveChatSupport() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="w-[300px] rounded-2xl border border-border bg-card shadow-xl p-4 mb-3">
          <div className="flex items-center justify-between mb-3">
            <p className="font-semibold text-sm">EduCore Live Support</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-md hover:bg-muted transition-colors"
              aria-label="Close chat panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Need help with course selection or enrollment? Chat with us now.
          </p>
          <a
            href="https://wa.me/254703916894?text=Hello%20EduCore%2C%20I%20need%20help%20choosing%20a%20training%20program."
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center rounded-lg hero-gradient text-primary-foreground px-3 py-2 text-sm font-medium"
          >
            Start Live Chat
          </a>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full hero-gradient text-primary-foreground px-4 py-3 shadow-lg hover:opacity-90 transition-opacity"
        aria-label="Open live chat"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="text-sm font-semibold">Live Chat</span>
      </button>
    </div>
  );
}
