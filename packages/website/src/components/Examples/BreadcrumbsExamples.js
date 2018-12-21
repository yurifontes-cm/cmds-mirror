import React, {Fragment} from 'react';
import {Breadcrumbs} from '@cmds/breadcrumbs';
import {CodeBlockExample} from '~components/CodeBlock';

const BreadcrumbsExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Breadcrumbs data={
    [
        {
            displayValue: 'Hello world',
            id: 'a',
            url: 'https://cmds.campmon.com/'
        },
        {
            displayValue: 'Good morning',
            id: 'b',
            url: 'https://cmds.campmon.com/'
        },
        {
            displayValue: 'Buona notte',
            id: 'c',
            url: 'https://cmds.campmon.com/'
        }
    ]
}></Breadcrumbs>`}
            id="breadcrumbs-default"
            title="Default"
        >
            <Breadcrumbs data={
                [
                    {
                        displayValue: 'Hello world',
                        id: 'a',
                        url: 'https://cmds.campmon.com/',
                    },
                    {
                        displayValue: 'Good morning',
                        id: 'b',
                        url: 'https://cmds.campmon.com/',
                    },
                    {
                        displayValue: 'Buona notte',
                        id: 'c',
                        url: 'https://cmds.campmon.com/',
                    },
                ]
            } />
        </CodeBlockExample>
    </React.Fragment>
);

export {BreadcrumbsExamples};
