import React from 'react';

export interface CreateDialogPanel {
    /**
     * Graphic icon for the panel.
     */
    icon: React.ReactNode;
    /**
     * Signals if the panel is disabled.
     */
    isDisabled?: boolean;
    /**
     * A unique identifier for the panel.
     */
    id: string;
    /**
     * A text description that appears under the title of the panel.
     */
    description: string;
    /**
     * A function that is called when the panel is clicked.
     */
    onClick: () => void;
    /**
     * Text for lozenge that will appear over the panel
     */
    lozengeText?: string;
    /**
     * Title for the panel.
     */
    title: string;
    /**
     * Text for infotip that appears when the panel is hovered.
     */
    tooltipText?: string;
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: CreateDialogPanel) => {
    return <div />;
};

export {NoOpComponent};
