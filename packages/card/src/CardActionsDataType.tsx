import React from 'react';

export interface CardActionsData {
    /**
     * A unique identifier for the action.
     */
    id: string;
    /**
     * The name of the action.
     */
    name: string;
    /**
     * A `href` value for the location the action links to.
     */
    href?: string;
    /**
     * A function that calls when clicked.
     */
    onClick?: () => void;
    /**
     * Signals if the action is a destructive action and should be highlighted.
     */
    isDestructiveAction?: boolean;
    /**
     * Allows you to add an icon alongside the action text.
     */
    iconSlot?: React.ReactNode | React.ReactNode[];
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: CardActionsData) => {
    return <div />;
};

export {NoOpComponent};
