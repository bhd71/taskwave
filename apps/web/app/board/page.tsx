'use client';

import React from 'react';
import { useAppSelector } from '../lib/hooks';
import Link from 'next/link';

const Page = () => {
  const { boards } = useAppSelector((state) => state.user);
  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-row flex-wrap w-full justify-start">
        {boards &&
          boards.map((board) => {
            return (
              <Link href={`/board-detail/${board.id}`} key={board.id}>
                <div className="p-6 border mb-2 rounded mr-4 hover:shadow-lg cursor-pointer min-w-[150px]">
                  <h2 className="text-xl">{board.name}</h2>
                  <p className="text-gray-600 mt-2">{board.description}</p>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default Page;
