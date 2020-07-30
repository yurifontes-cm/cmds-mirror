import React, {useEffect, useState} from 'react';
import copy from 'clipboard-copy';

interface CopyButton {
    className?: string;
    children: React.ReactNode;
    style?: any;
}
const CopyButton = ({className, children, style}: CopyButton) => {
    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {
        const {currentTarget} = event;

        const rawMarkup = currentTarget.textContent;

        copy(rawMarkup as string);
    };
    return (
        <button style={style} onClick={copyCode} type="button" className={className}>
            {children}
        </button>
    );
};

export {CopyButton};
