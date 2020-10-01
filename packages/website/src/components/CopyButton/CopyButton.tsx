import React, {useEffect, useState} from 'react';
import copy from 'clipboard-copy';
import {InfoTip} from '../InfoTip';

interface CopyButton {
    id?: string;
    className?: string;
    children: React.ReactNode;
    style?: any;
}

const CopyButton = ({id, className, children, style}: CopyButton) => {
    const [infoTipActive, setInfoTipActive] = useState(false);

    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {
        const {currentTarget} = event;

        const rawMarkup = currentTarget.textContent;

        copy(rawMarkup as string);

        setTimeout(() => {
            setInfoTipActive(true);
        }, 500);

        setTimeout(() => {
            setInfoTipActive(false);
        }, 2000);
    };

    return (
        <InfoTip
            id={id}
            infoTipSlot={
                <span>{infoTipActive ? 'Copied' : 'Click to copy'}</span>
            }
            infoTipTrigger={
                <button style={style} onClick={copyCode} type="button" className={className}>
                    {children}
                </button>
            }
            width={144}
            isActive={infoTipActive}
        />
    );
};

export {CopyButton};
