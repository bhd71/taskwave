'use client';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import React from 'react';
import { useLoginMutation } from '@/app/lib/services/authApi';
import { SubmitHandler, useForm } from 'react-hook-form';

interface IFormInputs {
  username: string;
  password: string;
}

const Page = () => {
  const { register, handleSubmit } = useForm<IFormInputs>();

  const [trigger] = useLoginMutation();


  const onSubmit: SubmitHandler<IFormInputs> = (data) => {
    trigger({
      username: data.username,
      password: data.password,
    });
    console.log(data);
  }


  return (
    <div className='flex flex-col w-1/2 relative m-auto mt-36'>
      <form onSubmit={handleSubmit(onSubmit)} className={'flex flex-col items-center gap-4'}>
        <Field>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <Input type="text" {...register('username')} />
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input type="password" {...register('password')} />
        </Field>

        <Button type={'submit'}>Log In</Button>
      </form>
    </div>
  );
};

export default Page;
