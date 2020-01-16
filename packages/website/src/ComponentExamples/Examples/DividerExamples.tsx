import React, {Component} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Divider} from '@cmds/divider';

const DividerExamples = () => (
    <React.Fragment>
        <InteractiveExample
            id="divider"
            attributesData={
                {
                    'spacing': [
                        {
                            type: 'choice',
                            value: 'none',
                        },
                        {
                            type: 'choice',
                            value: 'tiny',
                        },
                        {
                            type: 'choice',
                            value: 'small',
                        },
                        {
                            type: 'choice',
                            value: 'base',
                        },
                        {
                            type: 'choice',
                            value: 'medium',
                        },
                        {
                            type: 'choice',
                            value: 'large',
                        },
                        {
                            type: 'choice',
                            value: 'x-large',
                        },
                        {
                            type: 'choice',
                            value: 'xx-large',
                        },
                    ],
                }
            }
            code={
`<Divider spacing="base" />

<Divider spacing="none" />`
            }
        />
    </React.Fragment>
);

export {DividerExamples};
