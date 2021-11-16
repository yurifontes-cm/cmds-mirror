import React, {forwardRef} from 'react';
import classNames from 'classnames';
import './FilterButton.scss';
import {IconButton} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';

export interface Props {
    iconSlot?: React.ReactNode | React.ReactNode[];
    id: string;
}

const FilterButton = forwardRef<HTMLButtonElement, Props>(({
    iconSlot,
    id,
    ...props
}: Props, ref) => {

    return (
        <div className="cmds-filter-button">
            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                {iconSlot && (
                    <div className="cmds-filter-button__icon">
                        {iconSlot}
                    </div>
                )}
                <button className="cmds-filter-button__text-btn">
                    thing you selected
                </button>
                <IconButton
                    id={`clear-btn-${id}`}
                    iconTitle="Clear selection"
                    onClick={() => {}}
                >
                    <CloseIcon size="16" />
                </IconButton>
            </div>
        </div>
    );

});

export {FilterButton};