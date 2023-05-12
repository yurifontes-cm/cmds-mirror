import React, {Component, useState, useEffect, Fragment} from 'react';
import {Datepicker} from '../src/Datepicker';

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
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        isDateError: false,
        hasDisabledDates: false,
        label: true,
        isClearable: false,
    },
};

const ViewportExample = ({controlState: exampleState}) => {
    const [inputChangePicker, setInputChangePicker] = useState(undefined);

    const disabledDateProps = exampleState.hasDisabledDates
        ? {
              past: {year: '2018', month: '11', day: '15'},
              future: {year: '2018', month: '12', day: '10'},
          }
        : {};

    return (
        <div style={{height: '200vh', display: 'flex', 'align-items': 'center'}}>
            <Datepicker
                isDateError={exampleState.isDateError}
                date={{year: '2018', month: '11', day: '18'}}
                disableDates={disabledDateProps}
                isDateBlank={true}
                hideLabel={!exampleState.label}
                validateErrorMessage="Formatting error"
                label="Start Date"
                onDateChange={(dateObj) => {}}
                isClearable={exampleState.isClearable}
                onInputChange={(value) => {
                    setInputChangePicker(value);
                }}
                id="start-date-example-viewport"
            />
        </div>
    );
};

const InteractiveExample = ({controlState: exampleState}) => {
    const [inputChangePicker, setInputChangePicker] = useState(undefined);
    const [datepickerA, setDatepickerA] = useState({year: '2018', month: '11', day: '18'});
    const [datepickerB, setDatepickerB] = useState({year: '2018', month: '11', day: '18'});

    const disabledDateProps = exampleState.hasDisabledDates
        ? {
              past: {year: '2018', month: '11', day: '15'},
              future: {year: '2018', month: '12', day: '10'},
          }
        : {};

    useEffect(() => {
        console.log({inputChangePicker});
    }, [inputChangePicker]);

    return (
        <div>
            <div className="cmds-g-layout-grouping" style={{alignItems: 'start'}}>
                <Datepicker
                    isDateError={exampleState.isDateError}
                    date={datepickerA}
                    disableDates={disabledDateProps}
                    isDateBlank={true}
                    hideLabel={!exampleState.label}
                    validateErrorMessage="Formatting error"
                    label="Start Date"
                    onOpen={() => {
                        console.log('calendar opened!');
                    }}
                    onClose={() => {
                        console.log('calendar closed');
                    }}
                    onDateChange={(dateObj) => {
                        console.log('onDateChange', dateObj);
                        setDatepickerA(dateObj);
                    }}
                    isClearable={exampleState.isClearable}
                    onInputChange={(value) => {
                        setInputChangePicker(value);
                    }}
                    id="start-date-example"
                />
                {exampleState.isRanged ? (
                    <Datepicker
                        isDateError={exampleState.isDateError}
                        date={datepickerB}
                        disableDates={disabledDateProps}
                        isDateBlank={true}
                        hideLabel={!exampleState.label}
                        validateErrorMessage="Formatting error"
                        label="End Date"
                        onDateChange={(dateObj) => {
                            console.log('onDateChange', dateObj);
                            setDatepickerB(dateObj);
                        }}
                        isClearable={exampleState.isClearable}
                        onInputChange={(value) => {
                            setInputChangePicker(value);
                        }}
                        id="end-date-example"
                    />
                ) : null}
            </div>
        </div>
    );
};

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    {
        name: 'Viewport',
        category: 'Interactive',
        component: ViewportExample,
        controlSetup,
    },
];

export {examples};
