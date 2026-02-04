"use client";

import { useDispatch } from "react-redux";
import { toggleMenu } from "../store/uiSlice";
import DropdownMenu from "./DropdownMenu";

const messages = [
  {
    id: "msg-1",
    text: "Hey! Are we still on for tonight?",
    time: "19:32",
    outgoing: false,
  },
  {
    id: "msg-2",
    text: "Yep! I can meet at 8pm near the station.",
    time: "19:34",
    outgoing: true,
  },
];

export default function MessageList() {
  const dispatch = useDispatch();

  return (
    <div className="flex-1 space-y-4 overflow-y-auto bg-slate-950 px-6 py-4">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex ${message.outgoing ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`relative max-w-[70%] rounded-2xl px-4 py-2 text-sm shadow-lg ${
              message.outgoing
                ? "bg-emerald-500/90 text-slate-900"
                : "bg-slate-800 text-slate-100"
            }`}
          >
            <p>{message.text}</p>
            <div className="mt-2 flex items-center justify-end gap-2 text-[10px] opacity-75">
              <span>{message.time}</span>
              <button
                type="button"
                aria-label="Message options"
                className="rounded-full p-1 text-inherit transition hover:bg-black/10"
                onClick={() => dispatch(toggleMenu(`${message.id}-menu`))}
              >
                ⋮
              </button>
            </div>
            <DropdownMenu
              menuId={`${message.id}-menu`}
              items={["Reply", "Forward", "Star", "Delete"]}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
