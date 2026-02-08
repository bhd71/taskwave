'use client';

import { setSelectedBoard } from '@/app/lib/features/selectedBoardSlice';
import { useAppDispatch, useAppSelector } from '@/app/lib/hooks';
import { useGetTasksByBoardQuery } from '@/app/lib/services/tasksApi';
import { Task } from '@/app/lib/types/task.types';
import { useParams } from 'next/navigation';
import { TaskColumn } from './_component/TaskColumn';
import { TaskStatus } from '@/app/lib/enums/task.enums';
import { useEffect } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import { useTaskSocket } from '@/app/lib/hooks/useTaskSocket';

export default function BoardPage() {
  const dispatch = useAppDispatch();
  const { slug } = useParams();
  const { boards } = useAppSelector((state) => state.user);
  const { data: tasks, isLoading } = useGetTasksByBoardQuery(Number(slug));

  const { updateTask, isConnected } = useTaskSocket(Number(slug));
  console.log('[board-page] socket connected:', isConnected);
  useEffect(() => {
    const findSelectedBoard = boards.find((board) => board.id === Number(slug));
    dispatch(setSelectedBoard({ ...findSelectedBoard, tasks: tasks || [] }));
  }, [tasks, dispatch, boards, slug]);

  const selectedBoard = useAppSelector((state) => state.selectedBoard);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const tasksGroupedByStatus = selectedBoard?.tasks.reduce(
    (acc, task) => {
      if (!acc[task.status]) {
        acc[task.status] = [];
      }
      acc[task.status]!.push(task);
      return acc;
    },
    {} as Record<string, Task[]>,
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    const taskId = String(active.id).split('-')[1];
    const newStatus = over?.id as TaskStatus;

    const task = selectedBoard.tasks.find(t => t.id === Number(taskId));
    if (task && task.status === newStatus) {
      return; 
    }
    updateTask({ id: Number(taskId), status: newStatus });
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex flex-row gap-8 w-full h-full">
        <TaskColumn
          status={TaskStatus.TO_DO}
          tasks={tasksGroupedByStatus?.['To Do'] || []}
        />
        <div className="w-px bg-gray-300" />
        <TaskColumn
          status={TaskStatus.IN_PROGRESS}
          tasks={tasksGroupedByStatus?.['In Progress'] || []}
        />
        <div className="w-px bg-gray-300" />
        <TaskColumn
          status={TaskStatus.DONE}
          tasks={tasksGroupedByStatus?.['Done'] || []}
        />
      </div>
    </DndContext>
  );
}
