import React from 'react';

interface IconSpriteProps {
    iconName: string;
    spriteName: string;
}

// during testing we'll make spritename be something you can pass because I dont know where this will live

const IconSprite = ({iconName, spriteName = 'sprites', ...rest}: IconSpriteProps) => {
    return (
        <svg>
            <use xlinkHref={`${spriteName}.svg#${iconName}`} {...rest}></use>
        </svg>
    );
}

export {IconSprite};