import React, {forwardRef, useRef} from 'react';
import classNames from 'classnames';
import './FilterButton.scss';
import {IconButton} from './IconButton';
import {CloseIcon} from '@cmds/icon';

export interface Props {
    /**
     * Text content of the component.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Determines whether the focus state determined depending on the user’s input device.
     * Turning this on will only persist focus state when the keyboard input is used.
     */
    hasFocusVisible?: boolean;
    /**
     * An optional icon for the component.
     */
    iconSlot?: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the component is in an active state.
     */
    isFilterActive: boolean;
    /**
     * A function that is called when the FilterButton is cleared.
     */
    onClear: () => void;
    /**
     * A function that is called when the FilterButton is clicked.
     */
    onClick?: () => void;
    /**
     * A function for when a key is pressed.
     */
    onKeyDown?: () => void;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Allows the usage of React refs.
     */
    ref?: string;
}

const FilterButton = forwardRef<HTMLButtonElement, Props>(
    (
        {
            children,
            hasFocusVisible = false,
            iconSlot,
            id,
            isFilterActive = false,
            onClear,
            onClick,
            onKeyDown,
            qaOverride,
            ...props
        }: Props,
        ref
    ) => {
        const filterButtonRef = useRef<HTMLDivElement>(null);

        const focusButton = () => {
            if (filterButtonRef && filterButtonRef.current) {
                const filterButtonWrapper = filterButtonRef.current;

                const filterButton = filterButtonWrapper.querySelector('.js-cmds-filter-button');

                (filterButton as HTMLButtonElement).focus();
            }
        };

        return (
            <div
                className={classNames({
                    'cmds-filter-button': true,
                    'is-active': isFilterActive,
                    [`qa-filter-button-${id}`]: id && !qaOverride,
                    'cmds-filter-button--has-focus-visible': hasFocusVisible,
                })}
                ref={filterButtonRef}>
                <button
                    id={id}
                    className="cmds-filter-button__text-btn js-cmds-filter-button"
                    onClick={onClick}
                    onKeyDown={onKeyDown}
                    ref={ref}
                    type="button">
                    <span className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                        {iconSlot && <span className="cmds-filter-button__icon">{iconSlot}</span>}
                        <span>{children}</span>
                    </span>
                </button>
                {isFilterActive && (
                    <div className="cmds-filter-button__clear-btn">
                        <IconButton
                            appearance="none"
                            id={`clear-btn-${id}`}
                            iconTitle="Clear filter"
                            onClick={() => {
                                focusButton();
                                onClear();
                            }}
                            hasFocusVisible={hasFocusVisible}>
                            <CloseIcon size="16" />
                        </IconButton>
                    </div>
                )}
            </div>
        );
    }
);

export {FilterButton};
