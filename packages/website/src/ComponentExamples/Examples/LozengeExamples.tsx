import React, {useState, useEffect} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

import {Lozenge} from '@cmds/lozenge';

interface ComponentProps {
    [key: string]: any;
}

const LozengeExamplePreview = ({componentProps}: ComponentProps) => {
    const {appearance, isUppercase} = componentProps;
    console.log(isUppercase);

    return (
        <Lozenge {...componentProps}>
            {appearance === 'dark' ? `New tier` : `Developer`}
        </Lozenge>
    );
}

const LozengeExamples = () => (
    <React.Fragment>
        <InteractiveExample
            id="lozenge"
            defaultProps={
                {
                    appearance: 'light',
                    isUppercase: true,
                }
            }
            attributesData={
                {
                    'Appearance': [
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'light',
                            displayName: 'Light',
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'dark',
                            displayName: 'Dark',
                        },
                    ],
                    'Attributes': [
                        {
                            type: 'boolean',
                            propName: 'isUppercase',
                            value: true,
                            displayName: 'Uppercase',
                        }
                    ]
                }
            }
            component={(componentProps) => <LozengeExamplePreview {...componentProps} />}
            code={`<Lozenge appearance="dark">Developer</Lozenge>`}
        />
    </React.Fragment>
);

export {LozengeExamples};
