import React from 'react';
import {CodeBlock} from '../CodeBlock';
import './ExamplePanel.scss';

const ExamplePanel = ({title, render: ExampleRender, source}) => {
    return (
        <div>
            <h2 className="c-example-title">{title}</h2>
            <div className="c-example">
                <ExampleRender />
            </div>
            {source && <CodeBlock>{source}</CodeBlock>}
        </div>
    );
};

export {ExamplePanel};
