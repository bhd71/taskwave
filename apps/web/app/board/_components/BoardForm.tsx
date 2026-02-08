import {Field, FieldLabel} from '@/components/ui/field';
import {Input} from '@/components/ui/input';
import React from 'react';
import {SubmitHandler, useForm} from "react-hook-form";
import {Button} from "@/components/ui/button";


export interface ICreateBoardForm {
    boardName: string;
    description: string;
}

interface IProps {
    label: string;
    onSubmitHandler: (data: ICreateBoardForm) => void;
}

const BoardForm = ({label, onSubmitHandler}: IProps) => {
    const {register, handleSubmit } = useForm<ICreateBoardForm>()   

    const onSubmit: SubmitHandler<ICreateBoardForm> = (data) => {
        onSubmitHandler(data)
    }

    //TODO: add users on form

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className={'flex flex-col gap-4 items-end'}>
                <Field>
                    <FieldLabel htmlFor="board_name">Board Name</FieldLabel>
                    <Input id="board_name" placeholder="Name" {...register('boardName')} />
                </Field>
                <Field>
                    <FieldLabel htmlFor="description">Description</FieldLabel>
                    <Input id="description" placeholder="Description" {...register('description')} />
                </Field>
                <Button type={'submit'}>{label}</Button>
            </form>
        </div>
    );
};

export default BoardForm;
