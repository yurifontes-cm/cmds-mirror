import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import {Calendar} from './Calendar';
import {DateTime} from 'luxon';

interface CalendarPickerProps {
    isCalendarExternallyActive?: boolean;
    id: string;
    qaOverride?: string;
    date: string;
    onChange: (date: string) => void;
    onOpenPicker?: () => void;
    onClosePicker?: () => void;
}

const CalendarPicker = ({isCalendarExternallyActive, qaOverride, id, date, onChange, onClosePicker = () => {}, onOpenPicker = () => {}}: CalendarPickerProps) => {

    // takes a date string, returns a date string onChange

    const [isCalendarPickerActive, setCalendarPickerActive] = useState(false);

    // should probably set to todays date by default
    const [calendarDate, setCalendarDate] = useState({
        day: 2,
        month: 2,
        year: 2023,
    });

    const convertStringToDateObject = (dateString: string) => {
        const luxonObj = DateTime.fromISO(dateString).toObject();

        // once we add validation, this won't be needed
        const {day, month, year} = luxonObj as {day: number; month: number; year: number};

        setCalendarDate({day, month, year});
    }

    const padDate = (num: number): string => {
        return `${num}`.padStart(2, '0');
    }

    // when the date changes on the picker itself, convert to an ISO string, then output
    const convertDateObjectToString = (dateObject: {day: number; month: number; year: number}) => {

        const {day, month, year} = dateObject;

        const newISOString = `${year}-${padDate(month)}-${padDate(day)}`;

        onChange(newISOString);

    }

    useEffect(() => {

        convertStringToDateObject(date);

        // as date comes in and its valid, set calendarDate
    }, [date]);

    const activeProperty = isCalendarExternallyActive !== undefined ? isCalendarExternallyActive : isCalendarPickerActive;

    // centralized handle date change transformation from the input and the calendar
    const handleDateChange = (newDate: string) => {
        onChange(newDate);
    }

    const setPickerInactive = () => {
        // setCalendarPickerActive(false);
    }

    return (
        <div
            className={classNames({
                'cmds-calendarpicker': true,
                [`qa-calendarpicker-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}>

            <button
                style={{border: '1px solid #f0f', padding: '16px'}}
                onClick={() => {
                    setCalendarPickerActive(!isCalendarPickerActive);
                }}>
                    Show picker
            </button>

            <input
                type="text" autoCorrect="off" spellCheck="false" value={date} onChange={(event) => {
                const {currentTarget} = event;
                const {value} = currentTarget;

                handleDateChange(value)
            }} />

            {activeProperty ? <ReactClickOutside id={`click-calendarpicker-${id}`} callback={setPickerInactive}>
            <Calendar
                id={`cmds-calendar-picker-calendar-${id}`}
                numberOfMonths="one"
                date={calendarDate}
                type="single-date"
                onSelectDate={({day, month, year}) => {
                    setCalendarDate({day, month, year});

                    convertDateObjectToString({day, month, year});
                }}
        />
            </ReactClickOutside> : null}
        </div>
    )
}

export {CalendarPicker};