import React from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const ThumbsUpIcon = ({color = 'currentColor', ...rest}: Props) => {
    return (
        <Icon
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            viewBox="0 0 24 24"
            strokeLinejoin="round" {...rest}>
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
        </Icon>
    );
}

export {ThumbsUpIcon};