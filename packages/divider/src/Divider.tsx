import React from 'react';
import classNames from 'classnames';
import './Divider.scss';

export interface DividerProps {
    /**
     * Specifies amount of spacing above and below the Divider. Defaults to `'none'`.
     */
    spacing?: 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';
}

const Divider = ({spacing = 'none'}: DividerProps) => {
    const spacingTypes: Record<string, string> = {
        tiny: 'tiny',
        small: 'small',
        base: 'base',
        medium: 'medium',
        large: 'large',
        'x-large': 'x-large',
        'xx-large': 'xx-large',
        none: 'none',
    };

    const spacingType = spacingTypes[spacing];

    const classList = classNames({
        'cmds-divider': true,
        [`cmds-divider--spacing-${spacingType}`]: spacingType,
    });

    return <div className={classList} />;
};

export {Divider};
