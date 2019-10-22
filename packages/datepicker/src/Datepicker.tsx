import React, {FC} from 'react';
import {createCalendarBase} from './utils/calendarUtils';
import {dateObjectToState} from './utils/dateObjectToState';

interface DatepickerProps {
    date: DateTypes;
    label: string;
    id: string;
    onDateChange: () => void;
}

type DateTypes = {
    year: number;
    month: number;
    day: number;
};

const Datepicker: FC<DatepickerProps> = ({date, label, id, onDateChange}) => {
    const initialCalendar = createCalendarBase();

    console.log(dateObjectToState(initialCalendar, date));
    return <div>App</div>;
};

export {Datepicker};
