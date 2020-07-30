import React, {useState} from 'react';
import {Calendar} from '@cmds/calendar';

const CalendarPreview = () => {
    const [calendarDate, setCalendarDate] = useState({
        month: 5,
        year: 2020,
    });
    return (
        <React.Fragment>
            <Calendar
                id="bob"
                onSelectEndDate={(() => {})}
                onSelectStartDate={() => {}}
                date={calendarDate}
                onSelectDate={(dateObj) => {
                    setCalendarDate(dateObj);
                }}
            />
        </React.Fragment>
    );
};

export {CalendarPreview};
