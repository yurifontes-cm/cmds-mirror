import React, {forwardRef} from 'react';
import classNames from 'classnames';
import './FilterButton.scss';
import {IconButton} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';

export interface Props {
    id: string;
}

const FilterButton = forwardRef<HTMLButtonElement, Props>(({
    id,
    ...props
}: Props, ref) => {

    return (
        <div className="cmds-filter-button">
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
    );

});

export {FilterButton};