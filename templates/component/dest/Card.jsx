import React from 'react';
import './Card.scss';

export const Card = ({
    text = ''
}) => {
   
    return (
        <Card {...props}>
            {text}
        </Card>
    );
};
