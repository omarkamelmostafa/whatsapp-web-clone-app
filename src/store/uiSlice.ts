import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type UiState = {
  isOtherUserTyping: boolean;
  openMenuId: string | null;
  inputValue: string;
};

const initialState: UiState = {
  isOtherUserTyping: false,
  openMenuId: null,
  inputValue: "",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setOtherUserTyping(state, action: PayloadAction<boolean>) {
      state.isOtherUserTyping = action.payload;
    },
    toggleMenu(state, action: PayloadAction<string>) {
      state.openMenuId = state.openMenuId === action.payload ? null : action.payload;
    },
    closeMenu(state) {
      state.openMenuId = null;
    },
    setInputValue(state, action: PayloadAction<string>) {
      state.inputValue = action.payload;
    },
    clearInput(state) {
      state.inputValue = "";
    },
  },
});

export const {
  setOtherUserTyping,
  toggleMenu,
  closeMenu,
  setInputValue,
  clearInput,
} = uiSlice.actions;

export default uiSlice.reducer;
