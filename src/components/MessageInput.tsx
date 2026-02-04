"use client";

import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { clearInput, setInputValue } from "../store/uiSlice";

export default function MessageInput() {
  const dispatch = useDispatch();
  const inputValue = useSelector((state: RootState) => state.ui.inputValue);
  const hasText = inputValue.trim().length > 0;

  const handleSend = () => {
    if (!hasText) return;
    dispatch(clearInput());
  };

  return (
    <div className="flex items-center gap-3 border-t border-slate-800 bg-slate-900/80 px-4 py-3">
      <button
        type="button"
        className="rounded-full p-2 text-slate-300 transition hover:bg-slate-800 hover:text-slate-100"
        aria-label="Emoji"
      >
        😊
      </button>
      <input
        value={inputValue}
        onChange={(event) => dispatch(setInputValue(event.target.value))}
        placeholder="Type a message"
        className="flex-1 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-100 outline-none transition focus:border-emerald-400"
      />
      {hasText ? (
        <button
          type="button"
          onClick={handleSend}
          className="rounded-full bg-emerald-500 p-2 text-slate-900 transition hover:bg-emerald-400"
          aria-label="Send message"
        >
          ➤
        </button>
      ) : (
        <button
          type="button"
          className="rounded-full p-2 text-slate-300 transition hover:bg-slate-800 hover:text-slate-100"
          aria-label="Record voice message"
        >
          🎤
        </button>
      )}
    </div>
  );
}
