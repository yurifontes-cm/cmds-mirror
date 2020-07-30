import React from 'react';

interface LayoutContent {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const LayoutContent = ({children, guideSlot}: LayoutContent) => {
    return (
        <div style={{background: '#bdbdcb', flexGrow: 1, height: '100%', minHeight: '400px', position: 'relative'}}>
            {guideSlot}
            <div>
                {children}
            </div>
            
        </div>
    )
}

export {LayoutContent};