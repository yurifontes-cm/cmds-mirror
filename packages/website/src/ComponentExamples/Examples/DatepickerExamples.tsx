import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Datepicker} from '@cmds/datepicker';
import {Spacing} from '@cmds/spacing';

const DatepickerExampleWrapper = ({hasLabel, showSingleRanged, isClearable, isDisableDates}) => {
    const onDateChange = (dateObj) => {
        console.log('Date returned: ', dateObj);
    };

    return (
        <React.Fragment>
            <Spacing childrenSize="base">
                <div className="cmds-g-layout-grouping" style={{alignItems: 'start'}}>
                    <Datepicker
                        date={{year: '2018', month: '11', day: '20'}} // date prop must be provided so give today's date at least
                        validateErrorMessage="Formatting error"
                        label="Start date"
                        hideLabel={!hasLabel}
                        id="start-date"
                        onDateChange={onDateChange}
                        isClearable={isClearable}
                        disableDates={
                            isDisableDates && {
                                past: {year: '2018', month: '11', day: '15'},
                                future: {year: '2018', month: '12', day: '10'},
                            }
                        }
                    />
                    {showSingleRanged && (
                        <Datepicker
                            date={{year: '2018', month: '12', day: '11'}}
                            isDateBlank={true}
                            validateErrorMessage="Formatting error"
                            label="End date"
                            hideLabel={!hasLabel}
                            id="end-date"
                            onDateChange={onDateChange}
                            isClearable={isClearable}
                        />
                    )}
                </div>
            </Spacing>
        </React.Fragment>
    );
};

const DatepickerExamplePreview = ({componentProps}) => {
    return <DatepickerExampleWrapper {...componentProps} />;
};

const DatepickerExamples = () => (
    <InteractiveExample
        id="datepicker"
        defaultProps={{
            hasLabel: true,
        }}
        attributesData={{
            Attributes: [
                {
                    type: 'boolean',
                    propName: 'hasLabel',
                    value: true,
                    displayName: 'Label',
                },
                {
                    type: 'boolean',
                    propName: 'showSingleRanged',
                    value: false,
                    displayName: 'Show single ranged calendar',
                },
                {
                    type: 'boolean',
                    propName: 'isClearable',
                    value: false,
                    displayName: 'Show clear button (not appearing if input field is empty)',
                },
                {
                    type: 'boolean',
                    propName: 'isDisableDates',
                    value: false,
                    displayName: 'Disable dates (only for Start date below)',
                },
            ],
        }}
        component={(componentProps) => <DatepickerExamplePreview {...componentProps} />}
        code={`<Datepicker
    date={{year: '2018', month: '11', day: '5'}} // date prop must be provided so give today's date at least
    disableDates={{
        past: {year: '2018', month: '11', day: '15'},
        future: {year: '2018', month: '12', day: '10'},
    }}
    isClearable={true}
    isDateBlank={true}
    validateErrorMessage="Formatting error"
    label={hasLabel && 'Start date'}
    id="start-date"
    onDateChange={onDateChange}
/>`}
    />
);

export {DatepickerExamples};
