import React from 'react';

interface LayoutSidebar {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const LayoutSidebar = ({children, guideSlot}: LayoutSidebar) => {
    return (
        <div style={{background: '#e6e6e6', width: '200px', minHeight: '400px', height: '100%', position: 'relative'}}>
            {guideSlot}
            <div>
                {children}
            </div>
            
        </div>
    )
}

export {LayoutSidebar};