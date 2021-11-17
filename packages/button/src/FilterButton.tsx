import React, {forwardRef, useRef} from 'react';
import classNames from 'classnames';
import './FilterButton.scss';
import {IconButton} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';

export interface Props {
    children: React.ReactNode | React.ReactNode[];
    iconSlot?: React.ReactNode | React.ReactNode[];
    id: string;
    isFilterActive: boolean;
    onClear: () => void;
    onClick: () => void;
}

const FilterButton = forwardRef<HTMLButtonElement, Props>(({
    children,
    iconSlot,
    id,
    isFilterActive = false,
    onClear,
    onClick,
    ...props
}: Props, ref) => {

    const filterButtonRef = useRef(null);

    const focusButton = () => {
        if (filterButtonRef && filterButtonRef.current) {
            const filterButtonWrapper = filterButtonRef.current;

            const filterButton = (filterButtonWrapper as HTMLElement).querySelector('.js-cmds-filter-button');

            (filterButton as HTMLButtonElement).focus();
        }
    }

    return (
        <div
            className={classNames({
                'cmds-filter-button': true,
                'is-active': isFilterActive,
            })}
            ref={filterButtonRef}
        >
            <button
                className="cmds-filter-button__text-btn js-cmds-filter-button"
                onClick={onClick}
            >
                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                    {iconSlot && (
                        <div className="cmds-filter-button__icon">
                            {iconSlot}
                        </div>
                    )}
                    <span>{children}</span>
                </div>
            </button>
            {isFilterActive && (
                <div className="cmds-filter-button__clear-btn">
                    <IconButton
                        id={`clear-btn-${id}`}
                        iconTitle="Clear selection"
                        onClick={() => {
                            focusButton();
                            onClear();
                        }}
                    >
                        <CloseIcon size="16" />
                    </IconButton>
                </div>
            )}
        </div>
    );

});

export {FilterButton};