import { createSlice } from '@reduxjs/toolkit';
import { Board, Task } from '../types';

export interface ISelectedBoardState extends Omit<Board, 'id'> {
  id: number | null;
  tasks: Task[];
}

const initialState: ISelectedBoardState = {
  description: '',
  id: null,
  name: '',
  tasks: [],
};

const selectedBoardSlice = createSlice({
  name: 'selectedBoard',
  initialState,
  reducers: {
    setSelectedBoard(state, action) {
      return { ...state, ...action.payload };
    },
    setSelectedBoardTasks(state, action) {
      state.tasks = action.payload;
    },
    addTaskToSelectedBoard(state, action) {
      state.tasks.push(action.payload);
    },
    updateTaskInSelectedBoard(state, action) {
      const index = state.tasks.findIndex(task => task.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },
    removeTaskFromSelectedBoard(state, action) {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
  },
});

export default selectedBoardSlice.reducer;
export const { 
  setSelectedBoard, 
  setSelectedBoardTasks, 
  addTaskToSelectedBoard, 
  updateTaskInSelectedBoard, 
  removeTaskFromSelectedBoard 
} = selectedBoardSlice.actions;