import React from 'react';
import { BoardDetailHeader } from './header';

export default function BoardDetailLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div className="board-detail-layout">
      <BoardDetailHeader />
      <div className="mt-10 px-12">{children}</div>
      {modal}
    </div>
  );
}
