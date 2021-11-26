import React from 'react';
import classNames from 'classnames';
import './ExampleRender.css';
import {ResizeHandle} from '../../components/ResizeHandle';

interface ExampleRender {
    /**
     * Example component. Element will be cloned.
     */
    componentSlot: React.ReactNode;
    isFullWidth?: boolean;
    isMany?: boolean;
    isResizable?: boolean;
    minWidth?: number;
}

/**
 * Component in charge of the final rendered output
 */
const ExampleRender = ({componentSlot, isFullWidth, isMany, isResizable = false, minWidth}: ExampleRender) => {
    const showExample = (
        <div className={classNames({
                'cmds-docs-example-render': true,
                'cmds-docs-example-render--is-resizable': isResizable,
        })}>
            <div className="cmds-docs-example-render__inner"
                style={{
                    display: isFullWidth ? 'block' : 'flex',
                    justifyContent: isFullWidth ? 'normal' : 'center',
                }}>
                {componentSlot}
            </div>
        </div>
    );

    return (
        <React.Fragment>
            {isResizable ? <ResizeHandle minWidth={minWidth}>{showExample}</ResizeHandle> : showExample}
        </React.Fragment>
    );
};

export {ExampleRender};
