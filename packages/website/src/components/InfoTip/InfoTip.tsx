import React, {useEffect, useState} from 'react';
import classNames from 'classnames';
import './InfoTip.css';

interface InfoTipProps {
    id: string;
    infoTipSlot: React.ReactNode;
    infoTipTrigger: React.ReactNode;
    textAlign?: 'left';
    width?: number;
}

const InfoTip = ({id, infoTipSlot, infoTipTrigger, textAlign, width}: InfoTipProps) => {
    const convertPxToRem = (pxVal: number): string => {
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    const infoTipWidth = width ? {width: convertPxToRem(width)} : {};

    const classList = classNames({
        'c-info-tip c-info-tip--top-center': true,
        [`c-info-tip--text-${textAlign}`]: textAlign,
    });

    const displayInfoTipSlot = (
        <span className="c-info-tip__inner">
            <span className="c-info-tip__box" id={id} role="tooltip" style={infoTipWidth}>
                <span aria-hidden={true} className="c-info-tip__arrow" />
                {infoTipSlot}
            </span>
        </span>
    );

    const displayInfoTipTrigger = (
        <span aria-describedby={id} className="c-info-tip__trigger" tabIndex={0}>
            {infoTipTrigger}
        </span>
    );

    return (
        <div className={classList}>
            {displayInfoTipTrigger}
            {displayInfoTipSlot}
        </div>
    );
};

export {InfoTip};
