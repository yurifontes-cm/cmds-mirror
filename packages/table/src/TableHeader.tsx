import React from 'react';
import classNames from 'classnames';
import {Th} from './Th';
import {Checkbox as SolarCheckbox} from '@solar/react-checkbox';
import './TableHeader.scss';

interface TableHeaderProps {
    /**
     * Contents of the table header. Should be `Th` component or `th` element.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Allows a CSS class to be applied to the component. Useful to handle tooltips and other content added to the table header.
     */
    className?: string;
    /**
     * Signals if the table rows have actions (in an overflow menu).
     */
    hasActions?: boolean;
    /**
     * Signals if the table header has a bottom border. Will also apply spacing. Turned off by default.
     */
    hasBorderBottom?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the “Select all” checkbox is in an indeterminate state.
     */
    isSelectAllIndeterminate?: boolean;
    /**
     * Signals if the “Select all” checkbox is in a checked state.
     */
    isSelectAllChecked?: boolean;
    /**
     * Function to pass to the component to select all rows in the table. To be used with selectable `Tr` only.
     */
    onSelectAllChange?: () => void;
}

const TableHeader = ({
    children,
    className,
    hasActions = true,
    hasBorderBottom = false,
    id,
    isSelectAllIndeterminate,
    isSelectAllChecked,
    onSelectAllChange,
}: TableHeaderProps) => {
    const getCheckedAriaState = () => {
        if (!isSelectAllChecked && !isSelectAllIndeterminate) {
            return 'false';
        }

        if (isSelectAllChecked) {
            return 'true';
        }

        if (isSelectAllIndeterminate) {
            return 'mixed';
        }

        return undefined;
    }

    return (
        <tr
            className={classNames({
                'cmds-table-header': true,
                'cmds-table-header--is-indeterminate': isSelectAllIndeterminate,
                'cmds-table-header--has-border-bottom': hasBorderBottom,
            }, className)}
        >
            {onSelectAllChange && (
                <Th
                    width="2.25rem"
                    verticalAlign="middle"
                    cellSpacing="none"
                >
                    <div className="cmds-table-header__checkbox">
                        <SolarCheckbox
                            aria-checked={getCheckedAriaState()}
                            id={`table-header-select-all-${id}`}
                            checked={isSelectAllChecked}
                            hideLabel={true}
                            name={`select-all-${id}`}
                            label="Select all items"
                            onChange={onSelectAllChange}
                        />
                    </div>
                </Th>
            )}
            {children}
            {hasActions && (
                <Th className="cmds-table-header__actions">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            )}
        </tr>
    );
}

export {TableHeader};
