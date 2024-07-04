import React, {useEffect, useState} from 'react';

interface LayoutContent {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const LayoutContent = ({children, guideSlot}: LayoutContent) => {
    return (
        <div className="" style={{background: '#e1e1e4', flexGrow: 1, height: '100%', minHeight: '400px', position: 'relative'}}>
            {guideSlot}
            <div>{children}</div>
        </div>
    );
};

export {LayoutContent};
