import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {Datepicker} from '@cmds/datepicker';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Label',
                id: 'label',
            },
            {
                name: 'Error state',
                id: 'isDateError',
            },
            {
                name: 'Ranged calendar',
                id: 'isRanged',
            },
            {
                name: 'Show clear button (not appearing if input field is empty)',
                id: 'isClearable',
            },
            {
                name: 'Disable dates (only for Start date)',
                id: 'hasDisabledDates',
            },
            {
                name: 'Open/close callbacks',
                id: 'hasOpenClose',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const DatepickerExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        isDateError: false,
        hasDisabledDates: false,
        label: true,
        isClearable: false,
        hasOpenClose: false,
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

    const disabledDateProps = exampleState.hasDisabledDates
        ? {
              past: {year: '2018', month: '11', day: '15'},
              future: {year: '2018', month: '12', day: '10'},
          }
        : {};

    const [singleDate, setSingleDate] = useState({year: '2018', month: '11', day: '18'});

    const [startDate, setStartDate] = useState({year: '2018', month: '11', day: '18'});

    const [endDate, setEndDate] = useState({year: '2018', month: '12', day: '11'});

    const openCloseCallbacks = exampleState.hasOpenClose ? {
        onOpen: () => {
            console.log('Datepicker opened!');
        },
        onClose: () => {
            console.log('Datepicker closed!');
        },
    } : {};

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div className="cmds-g-layout-grouping" style={{alignItems: 'start'}}>
                                <Datepicker
                                    isDateError={exampleState.isDateError}
                                    date={singleDate}
                                    disableDates={disabledDateProps}
                                    isDateBlank={true}
                                    hideLabel={!exampleState.label}
                                    validateErrorMessage="Formatting error"
                                    label="Start Date"
                                    isClearable={exampleState.isClearable}
                                    id="start-date-example"
                                    onDateChange={({year, month, day}) => {
                                        console.log('dateObj: ', {day, month, year});
                                        setSingleDate({year, month, day});

                                    }}
                                    {...openCloseCallbacks}
                                />
                                {exampleState.isRanged ? (
                                    <Datepicker
                                        isDateError={false}
                                        date={endDate}
                                        validateErrorMessage="Formatting error"
                                        isClearable={exampleState.isClearable}
                                        label="End Date"
                                        id="end-date-example"
                                        onDateChange={({day, month, year}) => {
                                            console.log('dateObj: ', {day, month, year});
                                            setEndDate({day, month, year});
                                        }}
                                        {...openCloseCallbacks}
                                    />
                                ) : null}
                            </div>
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
                hiddenProps={['isRanged', 'hasDisabledDates', 'label']}
                name="Datepicker"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Datepicker} from '@cmds/datepicker';

const Example = () => {
    ${exampleState.isRanged ? `
    const [startDate, setStartDate] = useState({year: '2018', month: '11', day: '18'});

    const [endDate, setEndDate] = useState({year: '2018', month: '12', day: '11'});
    ` : `
    const [singleDate, setSingleDate] = useState({year: '2018', month: '11', day: '18'});
    `}
    return (
        <React.Fragment>
            <Datepicker
                label="Start date"
                id="example-datepicker"
                date={${exampleState.isRanged ? `startDate` : `singleDate`}}
                validateErrorMessage="Formatting error"
                isClearable={${exampleState.isClearable}}
                isDateError={${exampleState.isDateError}}
                onDateChange={({day, month ,year}) => {
                    ${exampleState.isRanged ? `setStartDate({day, month, year})` : `setSingleDate({day, month, year})`};
                }}${
                    exampleState.label
                        ? ''
                        : `
                hideLabel={${!exampleState.label}}`
                }${
                    exampleState.hasDisabledDates
                        ? `
                disableDates={{
                    past: {year: '2018', month: '11', day: '15'},
                    future: {year: '2018', month: '12', day: '10'},
                }}`
                        : ''
                }${exampleState.hasOpenClose ? `
                onOpen={() => { console.log('Datepicker opened!') }}
                onClose={() => { console.log('Datepicker closed!') }}`: ``}
            />${
                exampleState.isRanged
                    ? `
            <Datepicker
                isDateError={false}
                date={endDate}
                validateErrorMessage="Formatting error"
                isClearable={${exampleState.isClearable}}
                label="End Date"
                id="end-date-example"
                onDateChange={({day, month, year}) => {
                    setEndDate({day, month, year});
                    console.log('dateObj: ', dateObj);
                }}${exampleState.hasOpenClose ? `
                onOpen={() => { console.log('Datepicker opened!') }}
                onClose={() => { console.log('Datepicker closed!') }}`: ``}
            />
    `
                    : ''
            }
    </React.Fragment>
    );  
}

export {Example};`}
            />
        </div>
    );
};

export {DatepickerExamples};
