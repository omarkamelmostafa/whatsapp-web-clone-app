"use client";

import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { closeMenu } from "../store/uiSlice";

type DropdownMenuProps = {
  menuId: string;
  items: string[];
};

export default function DropdownMenu({ menuId, items }: DropdownMenuProps) {
  const dispatch = useDispatch();
  const openMenuId = useSelector((state: RootState) => state.ui.openMenuId);
  const isOpen = openMenuId === menuId;
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        dispatch(closeMenu());
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dispatch(closeMenu());
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [dispatch, isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="More options"
      className="absolute right-0 top-10 z-20 w-48 rounded-lg border border-slate-700 bg-slate-900/95 p-2 text-sm text-slate-100 shadow-xl"
    >
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item}>
            <button
              type="button"
              className="w-full rounded-md px-3 py-2 text-left transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
