import React, {Component} from 'react';
import {Datepicker} from '@cmds/datepicker';

class DatepickerExample extends Component<any, any> {
    onDateChange = (dateObj: any) => {
    };

    render() {
        return (
            <div className="cmds-g-layout-grouping" style={{alignItems: 'start'}}>
                <Datepicker
                    isDateError={false}
                    date={{year: '2018', month: '11', day: '18'}} // date prop must be provided so give today's date at least
                    disableDates={{
                        past: {year: '2018', month: '11', day: '15'},
                        future: {year: '2018', month: '12', day: '10'},
                    }}
                    isDateBlank={true}
                    validateErrorMessage="Formatting error"
                    label="Start Date"
                    id="start-date-preview"
                    onDateChange={this.onDateChange}
                />
                <Datepicker
                    isDateError={false}
                    date={{year: '2018', month: '12', day: '11'}}
                    validateErrorMessage="Formatting error"
                    label="End Date"
                    id="end-date-preview"
                    onDateChange={this.onDateChange}
                />
            </div>
        );
    }
}

const DatepickerPreview = () => <DatepickerExample />;

export {DatepickerPreview};
