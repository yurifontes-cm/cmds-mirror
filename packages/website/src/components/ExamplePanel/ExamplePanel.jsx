import React from 'react';
import { CodeBlock } from '../CodeBlock';
import './ExamplePanel.scss';

const ExamplePanel = ({ title, render: ExampleRender, source }) => {
    return (
        <div>
            <div className="c-title"> {title}</div>
            <div className="c-example">
                <ExampleRender />
            </div>
            <CodeBlock>{source}</CodeBlock>
        </div>
    );
};

export { ExamplePanel };
