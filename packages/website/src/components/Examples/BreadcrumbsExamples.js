import React, {Fragment} from 'react';
import {Breadcrumbs} from '@cmds/breadcrumbs';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const BreadcrumbsExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children" size="large">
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
                <CodeBlock>
{`<Breadcrumbs data={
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
`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {BreadcrumbsExamples};
