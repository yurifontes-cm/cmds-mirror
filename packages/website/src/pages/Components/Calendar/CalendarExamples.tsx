import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Calendar} from '@cmds/calendar';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Selection type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Single calendar',
                id: 'single-date',
            },
            {
                name: 'Range calendar',
                id: 'multi-date',
            },
        ],
    },
    {
        name: 'Number of months',
        id: 'numberOfMonths',
        type: 'union',
        values: [
            {
                name: 'One',
                id: 'one',
            },
            {
                name: 'Two',
                id: 'two',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Disabled dates before 3 Feb 2020',
                id: 'disabledBefore',
            },
            {
                name: 'Disabled dates after 3 Feb 2020',
                id: 'disabledAfter',
            },
            {
                name: 'Disable 5th - 10th every month',
                id: 'disabledCustom',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'disabledBefore',
        value: true,
        override: {
            disabledBefore: null,
        },
    },
    {
        prop: 'disabledBefore',
        value: false,
        override: {
            disabledBefore: null,
        },
    },
    {
        prop: 'disabledAfter',
        value: true,
        override: {
            disabledAfter: null,
        },
    },
    {
        prop: 'disabledAfter',
        value: false,
        override: {
            disabledAfter: null,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const CalendarExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        type: 'single-date',
        numberOfMonths: 'one',
        disabledCustom: false,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const [startDate, setStartDate] = useState({
        day: undefined,
        month: undefined,
        year: undefined,
    });

    const [endDate, setEndDate] = useState({
        day: undefined,
        month: undefined,
        year: undefined,
    });

    const [singleDate, setSingleDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    });

    const disabledDate = {
        day: 3,
        month: 2,
        year: 2020,
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <Calendar
                                date={singleDate}
                                onSelectStartDate={(dateObj) => {
                                    setStartDate(dateObj as any);
                                }}
                                onSelectEndDate={(dateObj) => {
                                    setEndDate(dateObj as any);
                                }}
                                disabledDatesBy={
                                    exampleState.disabledCustom
                                        ? (dateObj) => {
                                              const {day, month, year} = dateObj;

                                              if (day > 5 && day < 10) {
                                                  return true;
                                              }

                                              return false;
                                          }
                                        : () => false
                                }
                                startDate={startDate}
                                endDate={endDate}
                                disabledDatesAfter={exampleState.disabledAfter ? disabledDate : undefined}
                                disabledDatesBefore={exampleState.disabledBefore ? disabledDate : undefined}
                                onSelectDate={setSingleDate}
                                numberOfMonths={exampleState.numberOfMonths}
                                type={exampleState.type}
                                id="calendar-example"
                            />
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                name="Calendar"
                exampleState={exampleState}
                controls={controls}
                hiddenProps={['disabledCustom']}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`
    id="example"${
        exampleState.type === 'single-date'
            ? `
    date={{
        day: 2,
        month: 2,
        year: 2020,
    }}
    onSelectDate={(dateObj) => { console.log(dateObj); }}`
            : ''
    }${
                    exampleState.type === 'multi-date'
                        ? `
    startDate={startDate}
    endDate={endDate}
    onSelectStartDate={(dateObj) => { console.log(dateObj); }}
    onSelectEndDate={(dateObj) => { console.log(dateObj); }}`
                        : ''
                }${
                    exampleState.disabledAfter
                        ? `
    disabledDatesAfter={{
        day: 3,
        month: 2,
        year: 2020,
    }}`
                        : ''
                }${
                    exampleState.disabledBefore
                        ? `
    disabledDatesBefore={{
        day: 3,
        month: 2,
        year: 2020,
    }}`
                        : ''
                }${
                    exampleState.disabledCustom
                        ? `
    disabledDatesBy={(dateObj) => {
        const {day, month, year} = dateObj;

        if (day > 5 && day < 10) {
            return true;
        }

        return false;
    }}`
                        : ''
                }
    
    `}
            />
        </div>
    );
};

export {CalendarExamples};
