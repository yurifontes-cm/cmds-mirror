import React from 'react';
import classNames from 'classnames';
import {Th} from './Th';
import {Checkbox as SolarCheckbox} from '@solar/react-checkbox';
import './TableHeader.scss';

interface TableHeaderProps {
    /**
     * Contents of the table row. Should be the `th` or `td` elements or `Th` or `Td` components.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the “Select all” checkbox is in an indeterminate state.
     */
    isIndeterminateSelected?: boolean;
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
    id,
    isIndeterminateSelected,
    isSelectAllChecked,
    onSelectAllChange,
    ...props
}: TableHeaderProps) => {

    return (
        <tr
            {...props}
            className={classNames({
                'cmds-table-header': true,
                'cmds-table-header--is-indeterminate': isIndeterminateSelected,
            })}>
            {onSelectAllChange && (
                <Th
                    width="36px"
                    verticalAlign="middle"
                    cellSpacing="none"
                >
                    <div className="cmds-table-header__checkbox">
                        <SolarCheckbox
                            id={`table-header-select-all-${id}`}
                            checked={isSelectAllChecked}
                            hideLabel={true}
                            name="selectable"
                            label="Select all items"
                            onChange={onSelectAllChange}
                        />
                    </div>
                </Th>
            )}
            {children}
        </tr>
    );
}

export {TableHeader};
