import React from 'react';
import { BoardHeader } from './header';

const BoardLayout = ({
                         children,
                         modal,
                     }: {
    children: React.ReactNode
    modal: React.ReactNode
}) => {
    return (
        <div>
            {<BoardHeader />}
            <div className="mt-10 px-12">
                {children}
            </div>
            {modal}
        </div>
    );
};

export default BoardLayout;