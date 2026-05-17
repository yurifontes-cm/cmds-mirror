import React from 'react';
import {daysList} from './CalendarUtils';

const CalendarGridDayHeadings = () => {
    return (
        <tr>
            {daysList.map((dayItem, index) => (
                <th key={index} className="cmds-calendar__weekday-heading">
                    {dayItem.slice(0, 1)}
                </th>
            ))}
        </tr>
    );
};

export {CalendarGridDayHeadings};
