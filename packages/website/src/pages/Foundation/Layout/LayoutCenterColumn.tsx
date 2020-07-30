import React, {useEffect, useState} from 'react';

interface LayoutCenterColumn {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const LayoutCenterColumn = ({children, guideSlot}: LayoutCenterColumn) => {
    return (
        <div
            style={{
                position: 'relative',
                background: '#e6e6e6',
                width: '744px',
                height: '100%',
                minHeight: '400px',
                margin: '0 auto',
            }}>
            {guideSlot}
            <div>{children}</div>
        </div>
    );
};

export {LayoutCenterColumn};
