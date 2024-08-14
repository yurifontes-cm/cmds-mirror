import React, {useEffect, useState} from 'react';
import classNames from 'classnames';
import './InfoTip.css';

interface InfoTipProps {
    id: string;
    infoTipSlot: React.ReactNode;
    infoTipTrigger: React.ReactNode;
    isActive?: boolean;
    isCssControlled?: boolean;
    textAlign?: 'left';
    width?: number;
    position?: 'top-center' | 'bottom-center'
}

const InfoTip = ({id, infoTipSlot, position = 'top-center', infoTipTrigger, isActive, isCssControlled = true, textAlign, width}: InfoTipProps) => {
    const convertPxToRem = (pxVal: number): string => {
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    const classList = classNames({
        [`c-info-tip c-info-tip--${position}`]: true,
        [`c-info-tip--text-${textAlign}`]: textAlign,
        [`is-active`]: isActive,
    });

    const infoTipStyles = () => {
        const infoTipWidth = width ? {width: convertPxToRem(width)} : {};

        const getJavaScriptInfoTipStyle = () => {
            if (isActive) {
                return {
                    display: 'block',
                }
            }
            if (!isActive && !isCssControlled) {
                return {
                    display: 'none',
                }
            }
            return {};
        };

        const javaScriptControlledStyleMap = getJavaScriptInfoTipStyle();

        const infoTipStyles = {...infoTipWidth, ...javaScriptControlledStyleMap};

        return Object.keys(infoTipStyles).length > 0 ? infoTipStyles : {};
    }

    const displayInfoTipSlot = (
        <span className="c-info-tip__inner">
            <span className="c-info-tip__box" id={id} role="tooltip" style={infoTipStyles()}>
                <span aria-hidden={true} className="c-info-tip__arrow" />
                {infoTipSlot}
            </span>
        </span>
    );

    const displayInfoTipTrigger = (
        <span
            aria-describedby={id}
            className="c-info-tip__trigger"
            tabIndex={isCssControlled && !isActive ? 0 : undefined}
        >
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
