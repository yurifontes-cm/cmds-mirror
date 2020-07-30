import React from 'react';

interface LayoutCardItem {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const LayoutCardItem = ({children, guideSlot}: LayoutCardItem) => {
    return (
        <div style={{background: '#e6e6e6', width: '100%', height: '283px', position: 'relative'}}>
            {guideSlot}
            <div>
                {children}
            </div>
            
        </div>
    )
}

export {LayoutCardItem};