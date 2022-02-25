import React, {useEffect, useState} from 'react';
import {InfoTip} from '../../../components/InfoTip';
import copy from 'clipboard-copy';
import {CopyButton} from '../../../components/CopyButton';

interface ColorSwatch {
    id: string;
    backgroundColor?: string;
    description: string;
    size?: 'normal' | 'large';
    color?: string;
    style?: any;
    title?: string;
    propertyName?: string;
}
const ColorSwatch = ({
    id,
    backgroundColor = '#000',
    description,
    size = 'normal',
    color = 'rgba(0, 0, 0, 0.9)',
    style = {},
    title,
    propertyName,
}: ColorSwatch) => {
    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {
        const {currentTarget} = event;

        const text = currentTarget.textContent;

        copy(text as string);
    };

    return (
        <div className="c-color-swatch">
            <InfoTip
                id={id}
                infoTipSlot={<span>{description}</span>}
                infoTipTrigger={
                    <button
                        onClick={copyCode}
                        className={`c-color-swatch__swatch c-color-swatch__swatch--${size}`}
                        style={{backgroundColor, ...style}}>
                        <span className="c-color-swatch__color">
                            <code style={{color}}>{backgroundColor}</code>
                        </span>
                    </button>
                }
            />
            <div className="c-color-swatch__names">
                {title ? <p className="c-color-swatch__title">{title}</p> : null}
                {propertyName ? (
                    <CopyButton className="c-color-swatch__property-name">
                        <code>{propertyName}</code>
                    </CopyButton>
                ) : null}
            </div>
        </div>
    );
};

export {ColorSwatch};
