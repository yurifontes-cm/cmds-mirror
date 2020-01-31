import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Datepicker} from '@cmds/datepicker';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const DatepickerExampleWrapper = ({hasLabel, showSingleRanged}) => {
    const onDateChange = (dateObj) => {
        console.log('Date returned: ', dateObj);
    };

    return (
        <React.Fragment>
            <Spacing childrenSize="base">
                <div className="cmds-g-layout-grouping" style={{alignItems: 'start'}}>
                    <Datepicker
                        date={{year: '2018', month: '11', day: '5'}} // date prop must be provided so give today's date at least
                        isDateBlank={true}
                        validateErrorMessage="Formatting error"
                        label={hasLabel && 'Start date'}
                        id="start-date"
                        onDateChange={onDateChange}
                    />
                    {showSingleRanged && (
                        <Datepicker
                            date={{year: '2018', month: '12', day: '11'}}
                            validateErrorMessage="Formatting error"
                            label={hasLabel && 'End date'}
                            id="end-date"
                            onDateChange={onDateChange}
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
            ],
        }}
        component={(componentProps) => <DatepickerExamplePreview {...componentProps} />}
        code={`<Datepicker
    date={{year: '2018', month: '11', day: '5'}} // date prop must be provided so give today's date at least
    isDateBlank={true}
    validateErrorMessage="Formatting error"
    label={hasLabel && 'Start date'}
    id="start-date"
    onDateChange={onDateChange}
/>`}
    />
);

export {DatepickerExamples};
