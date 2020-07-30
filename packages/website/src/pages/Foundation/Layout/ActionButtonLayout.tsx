import React, {useEffect, useState} from 'react';

interface ActionButtonLayout {
    children: React.ReactNode;
}

const ActionButtonLayout = ({children}: ActionButtonLayout) => {
    return (
        <div style={{width: '100%', display: 'flex', justifyContent: 'flex-end'}}>
            <div style={{display: 'grid', alignItems: 'center', gridGap: '8px', gridTemplateColumns: '1fr 40px'}}>
                {children}
            </div>
        </div>
    );
};

export {ActionButtonLayout};
