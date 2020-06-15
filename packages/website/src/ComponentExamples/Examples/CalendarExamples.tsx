import React, {Component, useState} from 'react';
import {Calendar} from '@cmds/calendar';

import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';

interface ComponentProps {
    [key: string]: any;
}

const CalendarExamplePreview = ({componentProps}: ComponentProps) => {
    const {dateDisabled, dateDisplay, ...restProps} = componentProps;

    const dateProp =
        dateDisplay === 'default'
            ? {day: undefined, month: undefined, year: undefined}
            : {day: 1, month: 2, year: 2020};

    // the props are given here in a way that the interactive example understands
    // and converted to a way the component understands
    return <Calendar date={dateProp} onSelectDate={() => {}} id="example-calendar" {...restProps} />;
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
    const {dateDisplay, dateDisabled, numberOfMonths} = stateProps as any;

    // anything where our example prop doesn't match the actual component props
    // we can perform a translation here
    const bridgingStateProps = {
        ...stateProps,
        numberOfMonths,
        dateDisabled,
        dateDisplay,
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
                            propName: 'numberOfMonths',
                            value: 'one',
                            displayName: 'One (default)',
                        },
                        {
                            type: 'choice',
                            propName: 'numberOfMonths',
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
                            value: 'after',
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
