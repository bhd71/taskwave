import { createSlice, PayloadAction } from '@reduxjs/toolkit/react';
import { Board } from '../types';

export interface UserState {
  id: number | null;
  name: string;
  boards: Board[];
}

const initialState: UserState = {
  id: null,
  name: '',
  boards: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserState>) {
      state.id = action.payload.id;
      state.name = action.payload.name;
      state.boards = action.payload.boards;
    },
    addBoard(state, action: PayloadAction<Board>) {
      state.boards.push(action.payload);
    },
  },
});

export default userSlice.reducer;
export const { setUser, addBoard } = userSlice.actions;
