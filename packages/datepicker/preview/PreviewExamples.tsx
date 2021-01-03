import React, {Component, useState, Fragment} from 'react';
import {Datepicker} from '../src/Datepicker';
import {staticExamples} from './StaticExamples';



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
}

const InteractiveExample = ({controlState: exampleState}) => {
    const disabledDateProps = exampleState.hasDisabledDates
        ? {
              past: {year: '2018', month: '11', day: '15'},
              future: {year: '2018', month: '12', day: '10'},
          }
        : {};

    return (<div className="cmds-g-layout-grouping" style={{alignItems: 'start'}}>
            <Datepicker
                isDateError={exampleState.isDateError}
                date={{year: '2018', month: '11', day: '18'}}
                disableDates={disabledDateProps}
                isDateBlank={true}
                hideLabel={!exampleState.label}
                validateErrorMessage="Formatting error"
                label="Start Date"
                isClearable={exampleState.isClearable}
                id="start-date-example"
                onDateChange={(dateObj) => {
                    console.log('dateObj: ', dateObj);
                }}
            />
            {exampleState.isRanged ? (
                <Datepicker
                    isDateError={false}
                    date={{year: '2018', month: '12', day: '11'}}
                    validateErrorMessage="Formatting error"
                    isClearable={exampleState.isClearable}
                    label="End Date"
                    id="end-date-example"
                    onDateChange={() => {}}
                />
            ) : null}
        </div>);
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
   ...staticExamples,
];

export {examples};
