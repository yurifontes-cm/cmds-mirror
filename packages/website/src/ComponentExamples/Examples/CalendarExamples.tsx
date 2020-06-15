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
    return <Calendar onSelectDate={() => {}} id="example-calendar" date={{day: 1, month: 5, year: 2020}} />;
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
                    Appearance: [],
                    Attributes: [],
                }}
                component={(componentProps) => <CalendarExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
};

export {CalendarExamples};
