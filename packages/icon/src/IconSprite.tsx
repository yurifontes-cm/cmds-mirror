import React from 'react';

interface IconSpriteProps {
    iconName: string;
}

const IconSprite = ({iconName, ...rest}: IconSpriteProps) => {
    return (
        <svg>
            <use xlinkHref={`sprites.svg#${iconName}`} {...rest}></use>
        </svg>
    );
}

export {IconSprite};