import React, {Component} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Divider} from '@cmds/divider';

interface ComponentProps {
    [key: string]: any;
}

const DividerExamplePreview = ({componentProps}: ComponentProps) => (
    <React.Fragment>
        <div>A divider appears below this paragraph.</div>
        <Divider {...componentProps} />
        <div>It is used to separate content.</div>
    </React.Fragment>
);

const DividerExamples = () => (
    <React.Fragment>
        <InteractiveExample
            id="divider"
            defaultProps={
                {
                    spacing: 'none',
                }
            }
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
            component={(componentProps) => <DividerExamplePreview {...componentProps} />}
            code={
    `<Divider spacing="base" />

<Divider spacing="none" />`
            }
        />
    </React.Fragment>
);

export {DividerExamples};
