import React from 'react';
import './ExamplePanel.scss';

const ExamplePanel = ({render: ExampleRender}) => {
    return (
        <div className="c-example">
            <div className="c-example-content cmds-spacing--auto-large">
                <ExampleRender />
            </div>
        </div>
    );
};

export {ExamplePanel};
