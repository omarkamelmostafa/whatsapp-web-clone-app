"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { setOtherUserTyping, toggleMenu } from "../store/uiSlice";
import DropdownMenu from "./DropdownMenu";

export default function ChatHeader() {
  const dispatch = useDispatch();
  const isOtherUserTyping = useSelector(
    (state: RootState) => state.ui.isOtherUserTyping,
  );

  useEffect(() => {
    const typingTimeout = setTimeout(() => {
      dispatch(setOtherUserTyping(true));
    }, 1200);

    const stopTypingTimeout = setTimeout(() => {
      dispatch(setOtherUserTyping(false));
    }, 4200);

    return () => {
      clearTimeout(typingTimeout);
      clearTimeout(stopTypingTimeout);
    };
  }, [dispatch]);

  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-slate-700" />
        <div>
          <p className="text-sm font-semibold text-slate-100">Ariana Silva</p>
          <p className="text-xs text-emerald-400">
            {isOtherUserTyping ? "typing..." : "online"}
          </p>
        </div>
      </div>
      <div className="relative">
        <button
          type="button"
          aria-label="Chat menu"
          className="rounded-full p-2 text-slate-300 transition hover:bg-slate-800 hover:text-slate-100"
          onClick={() => dispatch(toggleMenu("chat-header-menu"))}
        >
          <span className="text-lg">⋮</span>
        </button>
        <DropdownMenu
          menuId="chat-header-menu"
          items={["Contact info", "Select messages", "Mute notifications", "Clear chat"]}
        />
      </div>
    </header>
  );
}
