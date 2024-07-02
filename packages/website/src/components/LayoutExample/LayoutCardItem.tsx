import React, {useEffect, useState} from 'react';

interface LayoutCardItem {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const LayoutCardItem = ({children, guideSlot}: LayoutCardItem) => {
    return (
        <div style={{background: 'var(--cmds-docs-css-library-background)', width: '100%', height: '283px', position: 'relative'}}>
            {guideSlot}
            <div>{children}</div>
        </div>
    );
};

export {LayoutCardItem};
