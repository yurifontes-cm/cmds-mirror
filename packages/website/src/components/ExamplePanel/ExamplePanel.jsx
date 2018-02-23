import React from 'react';
import {CodeBlock} from '../CodeBlock';
import './ExamplePanel.scss';

const ExamplePanel = ({title, render: ExampleRender, source}) => {
    return (
        <div className="c-example">
            <h2 className="c-example-title">{title}</h2>
            <div className="c-example-content cmds-spacing--auto-large">
                <ExampleRender />
            </div>
            {source && <CodeBlock>{source}</CodeBlock>}
        </div>
    );
};

export {ExamplePanel};
