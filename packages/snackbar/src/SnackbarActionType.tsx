import React from 'react';

export interface SnackbarAction {
    /**
     * A function that calls when the action button is clicked.
     */
    onClick: () => void;
    /**
     * Text for the button.
     */
    buttonText: string;
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: SnackbarAction) => {
    return <div />;
};

export {NoOpComponent};
