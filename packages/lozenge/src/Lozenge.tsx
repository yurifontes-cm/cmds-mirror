import classNames from 'classnames';
import React from 'react';
import './Lozenge.scss';

interface LozengeProps {
    /**
     * Applies styling to the component.
     */
    appearance?: 'light' | 'dark' | 'outline';
    /**
     * Contents of the Lozenge.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Allows you to set the theme for background and text color.
     */
    theme?: Partial<{
        color: string;
        backgroundColor: string;
    }>;
    /**
     * Specifies if the component’s text is uppercase.
     */
    isUppercase?: boolean;
}

const Lozenge = ({appearance = 'light', children, theme = {}, isUppercase = true}: LozengeProps) => {
    const classList = classNames({
        'cmds-lozenge': true,
        [`cmds-lozenge--${appearance}`]: appearance,
        [`cmds-lozenge--uppercase`]: isUppercase,
    });

    return (
        <span style={{...theme}} className={classList}>
            {children}
        </span>
    );
};

export {Lozenge};
