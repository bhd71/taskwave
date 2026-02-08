import { useEffect, useRef, useState } from 'react';
import { io, Socket, ManagerOptions, SocketOptions } from 'socket.io-client';
import { useAppDispatch } from '@/app/lib/hooks';
import {
	removeTaskFromSelectedBoard,
	updateTaskInSelectedBoard,
} from '@/app/lib/features/selectedBoardSlice';
import { Task } from '@/app/lib/types';

type UpdateTaskPayload = Partial<Task> & { id: number };

interface UseTaskSocketResult {
	socket: Socket | null;
	isConnected: boolean;
	updateTask: (payload: UpdateTaskPayload) => void;
	removeTask: (id: number) => void;
}

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const useTaskSocket = (boardId?: number): UseTaskSocketResult => {
	const dispatch = useAppDispatch();
	const socketRef = useRef<Socket | null>(null);
	const [isConnected, setIsConnected] = useState(false);

	useEffect(() => {
		console.log('[task-socket] effect start', SOCKET_URL);
		if (!SOCKET_URL) return;

		const options: Partial<ManagerOptions & SocketOptions> = {
			transports: ['websocket', 'polling'],
		};
		console.log('[task-socket] socket options', options);
		const socket = io(SOCKET_URL, options);
		socketRef.current = socket;
        console.log('[task-socket] socket initialized, ', socket);

		const handleConnect = () => setIsConnected(true);
		const handleDisconnect = () => setIsConnected(false);

		socket.on('connect', () => {
			console.log('[task-socket] connected', socket.id);
			handleConnect();
			
			// Join board room if boardId is provided
			if (boardId) {
				socket.emit('joinBoard', boardId, (response: any) => {
					console.log('[task-socket] joined board room', response);
				});
			}
		});
		socket.on('disconnect', () => {
			console.log('[task-socket] disconnected');
			handleDisconnect();
		});
		socket.on('connect_error', (error) => {
			console.error('[task-socket] connect_error', error?.message || error);
		});
		socket.on('error', (error) => {
			console.error('[task-socket] error', error);
		});
        
		socket.on('updateTaskEvent', (updatedTask: Task) => {
			console.log('[task-socket] updateTaskEvent', updatedTask);
			if (updatedTask?.id) {
				dispatch(updateTaskInSelectedBoard(updatedTask));
			}
		});

		socket.on('removeTaskEvent', (id: number) => {
			console.log('[task-socket] removeTaskEvent', id);
			if (typeof id === 'number') {
				dispatch(removeTaskFromSelectedBoard(id));
			}
		});

		return () => {
			if (boardId && socket.connected) {
				socket.emit('leaveBoard', boardId);
			}
			socket.off('connect', handleConnect);
			socket.off('disconnect', handleDisconnect);
			socket.off('updateTaskEvent');
			socket.off('removeTaskEvent');
			socket.disconnect();
			socketRef.current = null;
		};
	}, [dispatch, boardId]);

	const updateTask = (payload: UpdateTaskPayload) => {
		socketRef.current?.emit('updateTaskEvent', payload, (updatedTask?: Task) => {
            console.log('[task-socket] updateTask callback', updatedTask);
			if (updatedTask?.id) {
				dispatch(updateTaskInSelectedBoard(updatedTask));
			}
		});
	};

	const removeTask = (id: number) => {
		socketRef.current?.emit('removeTaskEvent', id, (removedId?: number) => {
			dispatch(removeTaskFromSelectedBoard(typeof removedId === 'number' ? removedId : id));
		});
	};

	return {
		socket: socketRef.current,
		isConnected,
		updateTask,
		removeTask,
	};
};