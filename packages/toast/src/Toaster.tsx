import React from 'react';
import classNames from 'classnames';

interface ToasterProps {
    /**
     * Contents of the Toaster. Should be the `Toast` component.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Specifies the position of the component relative to the parent element (apply `position: relative` to the parent).
     */
    position: 'bottom-right' | 'bottom-left' | 'top-left' | 'top-right';
}

const Toaster = ({
    children,
    position = 'bottom-left',
}: ToasterProps) => {
    const classList = classNames(
        {
            'cmds-toaster': true,
            [`cmds-toaster--${position}`]: true,
        }
    );

    return (
        <div className={classList}>
            {children}
        </div>
    );
}

export {Toaster};
