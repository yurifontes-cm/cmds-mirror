import React from 'react';
import classNames from 'classnames';

type Theme = 'cmds' | 'envelope-bridge' | 'envelope';

interface ThemeSwitcher {
    children: React.ReactNode | React.ReactNode[];
    theme: Theme;
}

const ThemeSwitcher = ({children, theme = 'cmds'}: ThemeSwitcher) => {
    return (
        <div
            className={classNames({
                [`cmds-theme-${theme}`]: theme !== 'cmds',
            })}>
            {children}
        </div>
    );
};

export {ThemeSwitcher};
