import React from 'react';
import classNames from 'classnames';

interface TabProps {
    /**
     * Contents of the Tab.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Optional supplementary text for the Tab, which will display under the title.
     */
    supplementaryText?: string;
    /**
     * Title for the component. Will display as the Tab text.
     */
    title: string;
    /**
     * Set Tab top spacing. The Tab has has top spacing by default; `none` will turn it off.
     */
    topSpacing?: 'none';
}

/**
 * Individual Tab for the Tabs component.
 */
const Tab = ({children, id, supplementaryText, title, topSpacing, ...props}: TabProps) => {

    const classList = classNames(
        {
            'cmds-tabs__panel': true,
            [`qa-tab-${id}`]: true,
            [`cmds-tabs__panel--top-spacing-${topSpacing}`]: topSpacing,
        }
    );

    return (
        <div
            aria-labelledby={`tab-name-${id}`}
            className={classList}
            id={`tab-${id}`}
            role="tabpanel"
            tabIndex={0}
            {...props}
        >
            {children}
        </div>
    );
}

export {Tab};
