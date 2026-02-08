'use client'
import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import {useRouter} from "next/navigation";
import { useAppSelector } from '@/app/lib/hooks';
import { useCreateTaskMutation } from '@/app/lib/services/tasksApi';
import { ITaskForm, TaskForm } from './_components/TaskForm';


const Page = () => {
    const board = useAppSelector(state => state.selectedBoard);

    const router = useRouter();

    const [trigger] = useCreateTaskMutation();

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            router.back();
        }
    };

    const submitHandler = async (data: ITaskForm) => {
        if (!board.id) return;
         console.log(data);
        const task = await trigger({...data, boardId: board.id}).unwrap();

        router.back();        
    }



    return (
        <Dialog open={true} onOpenChange={handleOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create task</DialogTitle>
                    <DialogDescription>
                        Create task and assign users to collaborate.
                    </DialogDescription>
                </DialogHeader>
                <TaskForm label={'Create'} onSubmitHandler={submitHandler} />
            </DialogContent>
        </Dialog>
    );
};

export default Page;