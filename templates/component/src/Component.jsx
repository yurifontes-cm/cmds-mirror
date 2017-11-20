import React from 'react';
import './{{Name}}.scss';

export const {{Name}} = ({
    children,
    ...props
}) => {
   
    return (
        <{{Name}} {...props}>
            {children}
        </{{Name}}>
    );
};
