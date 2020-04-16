import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {StatusBar} from '@cmds/status-bar';
import {Spacing} from '@cmds/spacing';

const StatusBarExamplePreview = ({componentProps}) => {
    return (
        <Spacing between="base">
            <div className="cmds-g-layout-grouping" style={{alignItems: 'start', width: '300px'}}>
                <StatusBar
                    {...componentProps}
                />
            </div>
        </Spacing>
    );
};

const codeSampleConfig = {
    componentName: `StatusBar`,
    implicitProperties: {},
    conditionalProperties: {
        level: {
            1: {
                level: 1,
            },
            2: {
                level: 2,
            },
            3: {
                level: 3,
            },
        },
    },
    properties: {
        level: {
            type: 'number',
            disabledBy: {},
        },
    }
}

const StatusBarExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <InteractiveExample
            onPropChange={(change) => onSetStateProps(change)}
            id="status-bar"
            defaultProps={{
                level: 1,
            }}
            attributesData={{
                Attributes: [
                    {
                        type: 'select',
                        propName: 'level',
                        value: 1,
                        displayName: '1',
                    },
                    {
                        type: 'select',
                        propName: 'level',
                        value: 2,
                        displayName: '2',
                    },
                    {
                        type: 'select',
                        propName: 'level',
                        value: 3,
                        displayName: '3',
                    },
                ],
            }}
            component={(componentProps) => <StatusBarExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
}

export {StatusBarExamples};
