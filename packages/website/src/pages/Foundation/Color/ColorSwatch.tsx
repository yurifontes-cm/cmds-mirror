import React, {useEffect, useState} from 'react';
import {InfoTip} from '../../../components/InfoTip';
import copy from 'clipboard-copy';

interface ColorSwatch {
    id: string;
    backgroundColor?: string;
    description: string;
    size?: 'normal' | 'large';
    color?: string;
    style?: any;
}
const ColorSwatch = ({
    id,
    backgroundColor = '#000',
    description,
    size = 'normal',
    color = 'rgba(0, 0, 0, 0.9)',
    style = {},
}: ColorSwatch) => {
    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {
        const {currentTarget} = event;

        const text = currentTarget.textContent;

        copy(text as string);
    };

    return (
        <div>
            <InfoTip
                id={id}
                infoTipSlot={<span>{description}</span>}
                infoTipTrigger={
                    <button
                        onClick={copyCode}
                        className={`cmds-docs-color-swatch cmds-docs-color-swatch--${size}`}
                        style={{backgroundColor, ...style}}>
                        <span className="cmds-docs-color-swatch__name">
                            <code style={{color}}>{backgroundColor}</code>
                        </span>
                    </button>
                }
            />
        </div>
    );
};

export {ColorSwatch};
