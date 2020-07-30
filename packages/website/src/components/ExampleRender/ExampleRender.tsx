import React, {useEffect, useState} from 'react';
import './ExampleRender.css';

interface ExampleRender {
    /**
     * Example component. Element will be cloned.
     */
    componentSlot: React.ReactNode;
    isFullWidth?: boolean;
    isMany?: boolean;
}

/**
 * Component in charge of the final rendered output
 */
const ExampleRender = ({componentSlot, isFullWidth, isMany}: ExampleRender) => {
    return (
        <div
            className="cmds-docs-example-render"
            style={{position: 'relative', padding: '40px', display: 'flex', alignItems: 'center'}}>
            <div
                style={{
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    width: '100%',
                    display: isFullWidth ? 'block' : 'flex',
                    justifyContent: isFullWidth ? 'normal' : 'center',
                }}>
                {componentSlot}
            </div>
        </div>
    );
};

export {ExampleRender};
