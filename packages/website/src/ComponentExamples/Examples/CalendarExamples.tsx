import React, {Component, useState} from 'react';
import {Calendar} from '@cmds/calendar';

import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';

interface ComponentProps {
    [key: string]: any;
}

const CalendarExamplePreview = ({componentProps}: ComponentProps) => {
    // the props are given here in a way that the interactive example understands
    // and converted to a way the component understands
    return <Calendar onSelectDate={() => {}} id="example-calendar" date={{day: undefined, month: 5, year: 2020}} />;
};

/**
 * Configuration options for what to display in the code sample
 * when different options are set
 */
const codeSampleConfig = {
    componentName: `Calendar`,
    children: null,
    // what does it get by default?
    implicitProperties: {},
    conditionalProperties: {},
    properties: {},
};

const CalendarExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    // state for the example to use
    const {disableDatesAfter, disableDatesBefore, twoMonths} = stateProps as any;

    // anything where our example prop doesn't match the actual component props
    // we can perform a translation here
    const bridgingStateProps = {
        ...stateProps,
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                id="calendar-sample"
                onPropChange={(change) => onSetStateProps(change)}
                defaultProps={{}}
                attributesData={{
                    Date: [
                        {
                            type: 'choice',
                            propName: 'dateDisplay',
                            value: 'default',
                            displayName: 'No date selected (today)',
                        },
                        {
                            type: 'choice',
                            propName: 'dateDisplay',
                            value: 'pre-selected',
                            displayName: '1 Feb 2020',
                        },
                    ],
                    'Show Months': [
                        {
                            type: 'choice',
                            propName: 'showMonths',
                            value: 'default',
                            displayName: 'Default',
                        },
                        {
                            type: 'choice',
                            propName: 'showMonths',
                            value: 'one',
                            displayName: 'One',
                        },
                        {
                            type: 'choice',
                            propName: 'showMonths',
                            value: 'two',
                            displayName: 'Two',
                        },
                    ],
                    'Disabled Dates': [
                        {
                            type: 'choice',
                            propName: 'dateDisabled',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'choice',
                            propName: 'dateDisabled',
                            value: 'before',
                            displayName: 'Before',
                        },
                        {
                            type: 'choice',
                            propName: 'dateDisabled',
                            value: 'pre-selected',
                            displayName: 'After',
                        },
                    ],
                }}
                component={(componentProps) => <CalendarExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
};

export {CalendarExamples};
