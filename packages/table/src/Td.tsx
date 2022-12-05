import React from 'react';
import classNames from 'classnames';

interface Props {
    /**
     * Allows a CSS class to be applied to the component.
     */
    className?: string;
    /**
     * Contents of the table cell.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Signals if the component includes a link that needs a subtle appearance.
     */
    hasSubtleLink?: boolean;
    /**
     * Alignment of text in a table data cell.
     */
    textAlign?: string;
    /**
     * Vertical alignment of text in a table data cell.
     */
    verticalAlign?: string;
}

const Td = ({
    children,
    className,
    hasSubtleLink,
    textAlign = 'left',
    verticalAlign = 'top',
    ...props
}: Props) => {

    const classList = classNames(
        {
            'cmds-td': true,
            'cmds-td--left-padding': textAlign !== 'right',
            'cmds-td--subtle-link': hasSubtleLink,
            [`cmds-td--text-align-${textAlign}`]: true,
            [`cmds-td--vertical-align-${verticalAlign}`]: true,
        },
        className
    );

    return (
        <td className={classList} {...props}>
            {children}
        </td>
    );
}

export {Td};
