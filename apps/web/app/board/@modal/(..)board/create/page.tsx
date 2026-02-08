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
import BoardForm, { ICreateBoardForm } from "@/app/board/_components/BoardForm";
import { useCreateBoardMutation } from '@/app/lib/services/boardsApi';
import { useAppDispatch } from '@/app/lib/hooks';
import { addBoard } from '@/app/lib/features/userSlice';


const Page = () => {
    const dispatch = useAppDispatch()
    const router = useRouter();

    const [trigger] = useCreateBoardMutation();

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            router.back();
        }
    };

    const submitHandler = async ({ boardName, description }: ICreateBoardForm) => {
        const board = await trigger({name: boardName, description }).unwrap();
        dispatch(addBoard(board));

        router.back();        
    }



    return (
        <Dialog open={true} onOpenChange={handleOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create board</DialogTitle>
                    <DialogDescription>
                        Create board and assign users to collaborate.
                    </DialogDescription>
                </DialogHeader>
                <BoardForm label={'Create'} onSubmitHandler={submitHandler} />
            </DialogContent>
        </Dialog>
    );
};

export default Page;