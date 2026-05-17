import React from 'react';

export interface RowActionsData {
    /**
     * A `href` value for the location the component links to.
     */
    href?: string;
    /**
     * A unique identifier for the action.
     */
    id: string;
    /**
     * The name of the action.
     */
    name: string;
    /**
     * A function that calls when clicked.
     */
    onClick?: () => void;
    /**
     * Signals if the action is a destructive action and should be highlighted.
     */
    isDestructiveAction?: boolean;
    /**
     * Adds a divider underneath the item it is applied to.
     */
    hasDivider?: boolean;
    /**
     * An optional icon for the action item.
     */
    iconSlot?: React.ReactNode | React.ReactNode[];
    /**
     * Signals if the link (`href`) should open in a new tab/window.
     */
    isLinkNewWindow?: boolean;
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: RowActionsData) => {
    return <div />;
};

export {NoOpComponent};
