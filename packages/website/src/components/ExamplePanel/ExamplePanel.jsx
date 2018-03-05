import React from 'react';
import {CodeBlock} from '../CodeBlock';
import './ExamplePanel.scss';

const ExamplePanel = ({title, render: ExampleRender, source}) => {
    return (
        <div className="c-example">
            <div className="c-example-content cmds-spacing--auto-large">
                <ExampleRender />
            </div>
            {source && <CodeBlock>{source}</CodeBlock>}
        </div>
    );
};

export {ExamplePanel};
