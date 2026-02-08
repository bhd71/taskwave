'use client'
import Link from 'next/link';
import { useAppSelector } from '../lib/hooks';


export const BoardHeader = () => {
  const { name } = useAppSelector((state) => state.user);


  return (
    <header className="flex flex-row justify-between w-full px-18 py-12 border-b border-border shadow-sm">
      <h1>{name}</h1>
      <Link
        href="/board/create"
        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
      >
        Create Board
      </Link>
    </header>
  );
};
