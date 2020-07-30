import React from 'react';
import './Icon.css';

interface Icon {
    children?: React.ReactNode;
}

const Icon = ({children}: Icon) => {
    return (
        <div>
            {children}
        </div>
    );
}

export {Icon};