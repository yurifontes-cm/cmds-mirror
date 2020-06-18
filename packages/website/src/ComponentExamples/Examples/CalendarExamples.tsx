import React, {Component, useState} from 'react';
import {Calendar} from '@cmds/calendar';

import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';

interface DateType {
    year: number;
    day: number;
    month: number;
}

interface ComponentProps {
    [key: string]: any;
}

const CalendarExamplePreview = ({componentProps}: ComponentProps) => {
    const {afterDisabled, type, beforeDisabled, ...restProps} = componentProps;

    const disabledAfter = afterDisabled
        ? {
              day: 3,
              month: 2,
              year: 2020,
          }
        : undefined;

    const disabledBefore = beforeDisabled
        ? {
              day: 3,
              month: 2,
              year: 2020,
          }
        : undefined;

    const [calendarDate, setCalendarDate] = useState({
        month: undefined,
        year: undefined,
        day: undefined,
    });

    const [startDate, setStartDate] = useState({
        month: undefined,
        year: undefined,
        day: undefined,
    });

    const [endDate, setEndDate] = useState({
        month: undefined,
        year: undefined,
        day: undefined,
    });

    const emptyDate = {
        month: undefined,
        year: undefined,
        day: undefined,
    };

    // the props are given here in a way that the interactive example understands
    // and converted to a way the component understands
    return (
        <Calendar
            {...restProps}
            disabledDatesAfter={disabledAfter}
            disabledDatesBefore={disabledBefore}
            date={calendarDate}
            startDate={type === 'multi-date' ? startDate : emptyDate}
            endDate={type === 'multi-date' ? endDate : emptyDate}
            type={type}
            onSelectStartDate={(dateObj) => {
                setStartDate(dateObj as DateType);
            }}
            onSelectEndDate={(dateObj) => {
                setEndDate(dateObj as DateType);
            }}
            onSelectDate={(dateObj) => {
                console.log('date: ', dateObj);
                setCalendarDate(dateObj);
            }}
            id="example-calendar"
        />
    );
};

/**
 * Configuration options for what to display in the code sample
 * when different options are set
 */
const codeSampleConfig = {
    componentName: `Calendar`,
    children: null,
    // what does it get by default?
    implicitProperties: {
        numberOfMonths: 'one',
        afterDisabled: false,
        beforeDisabled: false,
        disabledDatesAfter: false,
        disabledDatesBefore: false,
        date: 'pre-selected',
    },
    conditionalProperties: {
        disabledDatesAfter: {
            true: {
                disabledDatesAfter: `{
        day: 3,
        month: 2,
        year: 2020,
    }`,
            },
        },
        disabledDatesBefore: {
            true: {
                disabledDatesBefore: `{
        day: 3,
        month: 2,
        year: 2020,
    }`,
            },
        },
    },
    defaultProperties: `id="wat" onSelectDate={(dateObj) => { console.log(dateObj); }}`,
    properties: {
        id: {
            type: 'string',
            disabledBy: {},
        },
        numberOfMonths: {
            type: 'string',
            disabledBy: {},
        },
        date: {
            type: 'object',
            disabledBy: {},
        },
        disabledDatesAfter: {
            type: 'object',
            disabledBy: {},
        },
        disabledDatesBefore: {
            type: 'object',
            disabledBy: {},
        },
        onSelectDate: {
            type: 'function',
            disabledBy: {},
        },
    },
};

const CalendarExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    // state for the example to use
    const {dateDisplay, afterDisabled, beforeDisabled, numberOfMonths} = stateProps as any;

    // anything where our example prop doesn't match the actual component props
    // we can perform a translation here
    const bridgingStateProps = {
        ...stateProps,
        numberOfMonths,
        afterDisabled,
        beforeDisabled,
        disabledDatesAfter: afterDisabled,
        disabledDatesBefore: beforeDisabled,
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
                    Type: [
                        {
                            type: 'choice',
                            propName: 'type',
                            value: 'single-date',
                            displayName: 'Single Calendar',
                        },
                        {
                            type: 'choice',
                            propName: 'type',
                            value: 'multi-date',
                            displayName: 'Range Calendar',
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
                    Attributes: [
                        {
                            type: 'boolean',
                            propName: 'beforeDisabled',
                            value: 'true',
                            displayName: 'Disabled dates before 3 Feb 2020',
                        },
                        {
                            type: 'boolean',
                            propName: 'afterDisabled',
                            value: 'true',
                            displayName: 'Disabled dates after 3 Feb 2020',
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
