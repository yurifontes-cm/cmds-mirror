import React from 'react';
import './Component.scss';

export const Component = ({
    text = ''
}) => {
   
    return (
        <Component {...props}>
            {text}
        </Component>
    );
};
