import React from 'react';
import './{{Name}}.scss';

export const {{Name}} = ({
    text = ''
}) => {
   
    return (
        <{{Name}} {...props}>
            {text}
        </{{Name}}>
    );
};
