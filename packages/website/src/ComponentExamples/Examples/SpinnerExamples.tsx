import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {Spinner} from '@cmds/spinner';

interface ComponentProps {
    [key: string]: any;
}

const SpinnerExamplePreview = ({componentProps}: ComponentProps) => {
    const {size} = componentProps;

    return (
        <React.Fragment>
            {size === 'full' ? (
                <div style={{height: '30rem', width: '100%', position: 'relative'}}>
                    <Spinner {...componentProps} />
                </div>
            ) : (
                <Spinner {...componentProps} />
            )}
        </React.Fragment>
    );
}

const codeSampleConfig = {
    componentName: ``,
    children: `<Spinner />`,
    implicitProperties: {},
    conditionalProperties: {
        size: {
            large: {
                children: `<Spinner size="large" />`,
            },
            full: {
                children: `/** Use a CSS class; inline style and background for demonstration only */
<div style={{backgroundColor: '#cae1fc', height: '30rem', width: '100%', position: 'relative'}}>
    <Spinner size="full" />
</div>`
            },
        },
    },
    properties: {
        size: {
            type: 'string',
            disabledBy: {
                size: ['small'],
            },
        },
    }
}

const SpinnerExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="spinner"
                defaultProps={
                    {
                        size: 'small',
                    }
                }
                attributesData={
                    {
                        'Size': [
                            {
                                type: 'choice',
                                propName: 'size',
                                value: 'small',
                                displayName: 'Small',
                            },
                            {
                                type: 'choice',
                                propName: 'size',
                                value: 'large',
                                displayName: 'Large',
                            },
                            {
                                type: 'choice',
                                propName: 'size',
                                value: 'full',
                                displayName: 'Full',
                            },
                        ]
                    }
                }
                component={(componentProps) => <SpinnerExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
}

export {SpinnerExamples};
