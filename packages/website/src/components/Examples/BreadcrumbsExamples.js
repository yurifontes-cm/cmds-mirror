import React, {Fragment} from 'react';
import {Breadcrumbs} from '@cmds/breadcrumbs';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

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
                <Codeblock>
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
                </Codeblock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {BreadcrumbsExamples};
