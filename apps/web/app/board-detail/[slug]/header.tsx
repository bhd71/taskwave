'use client';
import { useAppSelector } from "@/app/lib/hooks";
import Link from "next/link";
import { useParams } from "next/navigation";


export const BoardDetailHeader = () => {
    const {slug } = useParams()
    const {boards} = useAppSelector((state) => state.user);
    const board = boards.find((b) => b.id.toString() === slug);
    
    return (
      <header className="flex flex-row justify-between w-full px-18 py-12 border-b border-border shadow-sm">
      <h1>{board?.name}</h1>
      <Link
        href={`/board-detail/${slug}/task/create`}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
      >
        Create Task
      </Link>
    </header>
    );
}