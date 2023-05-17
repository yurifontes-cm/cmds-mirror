import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import {Calendar} from './Calendar';
import {SimpleDateObject} from './CalendarUtils';
import {convertDateObjectToString, convertStringToDateObject, getDefaultDate} from './CalendarUtils';
import {CalendarPopup} from './CalendarPopup';
import {Input} from '@solar/react-input';
import './CalendarPicker.scss';

interface CalendarPickerProps {
    /** Custom function to disable specific days */
    disabledDatesBy?: (date: SimpleDateObject) => boolean;
    /** A date object `{day, month, year}` of dates to disable before.  */
    disabledDatesBefore?: SimpleDateObject;
    /** A date object `{day, month, year}` of dates to disable after. */
    disabledDatesAfter?: SimpleDateObject;
    numberOfMonths?: 'one' | 'two';
    isCalendarExternallyActive?: boolean;
    id: string;
    format?: 'iso',
    label: string;
    hideLabel?: boolean;
    date: string;
    shouldCloseOnCommit?: boolean;
    onChange: (date: string) => void;
    onOpenPicker?: () => void;
    onClosePicker?: () => void;
    /** When a date is selected from the picker, the enter key is pressed, or the input is blurred */
    onCommit?: () => void;
    /** Shows the previous months days on the calendar */
    isSiblingMonthsVisible?: boolean;
    qaOverride?: string;
}

const CalendarPicker = ({
    isCalendarExternallyActive,
    qaOverride,
    id,
    date,
    onChange,
    // format will be how we get parity with schedule campaigns
    format = 'iso',
    label,
    hideLabel = false,
    isSiblingMonthsVisible,
    onClosePicker = () => {},
    onOpenPicker = () => {},
    onCommit = () => {},
    numberOfMonths = 'one',
    shouldCloseOnCommit = true,
    disabledDatesBefore,
    disabledDatesAfter,
    disabledDatesBy,
}: CalendarPickerProps) => {

    const inputRef = useRef<HTMLInputElement>(null);

    const dateDefaults = getDefaultDate();

    // takes a date string, returns a date string onChange

    const [isCalendarPickerActive, setCalendarPickerActive] = useState(false);

    // should probably set to todays date by default
    const [calendarDate, setCalendarDate] = useState({
        day: 2,
        month: 2,
        year: 2023,
    });

    useEffect(() => {

        const newDateObject = convertStringToDateObject(date);

        setCalendarDate(newDateObject);

        // as date comes in and its valid, set calendarDate
    }, [date]);

    const activeProperty = isCalendarExternallyActive !== undefined ? isCalendarExternallyActive : isCalendarPickerActive;

    // centralized handle date change transformation from the input and the calendar
    const handleDateChange = (newDate: string) => {
        onChange(newDate);
    }

    const setPickerInactive = () => {
        setCalendarPickerActive(false);
        onClosePicker();
    }

    const clearDate = () => {
        onChange('');
    }

    // Datepicker has a 'clearable button'

    return (
        <div
            className={classNames({
                'cmds-calendarpicker': true,
                [`cmds-calendarpicker-${id}`]: true,
                [`qa-calendarpicker-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}>
            <label
                className={classNames({
                'cmds-g-visuallyhidden': hideLabel,
                'cmds-label': true,
            })}>
                {label}
            </label>

            <div className="cmds-calendarpicker__inner">
                <Input
                    id={`cmds-calendar-picker-input-${id}`}
                    placeholder={dateDefaults.dateString || ''}
                    ref={inputRef}
                    onBlur={() => {
                        onCommit();
                    }}
                    type="text" autoCorrect="off"
                    spellCheck="false"
                    value={date}
                    onKeyDown={(event) => {
                        const {key} = event;

                        if (key === 'Enter') {
                            setCalendarPickerActive(false);
                            onCommit();
                        }
                    }}
                    onFocus={() => {
                        setCalendarPickerActive(true);
                    }}
                    onChange={(event) => {
                        const {currentTarget} = event;
                        const {value} = currentTarget;

                        handleDateChange(value)
                    }} />
                 {/* <button type="button" id={`cmds-calendar-picker-clear-${id}`} onClick={clearDate}>Clear date</button> */}



            {activeProperty ? <ReactClickOutside excludeSelectors={[`#cmds-calendar-picker-input-${id}`]} id={`click-calendarpicker-${id}`} callback={setPickerInactive}>
                <CalendarPopup onClose={() => {}}>
                    <Calendar
                        id={`cmds-calendar-picker-calendar-${id}`}
                        numberOfMonths={numberOfMonths}
                        date={calendarDate}
                        isSiblingMonthsVisible={isSiblingMonthsVisible}
                        disabledDatesBy={disabledDatesBy}
                        disabledDatesBefore={disabledDatesBefore}
                        disabledDatesAfter={disabledDatesAfter}
                        type="single-date"
                        onSelectDate={({day, month, year}) => {
                            setCalendarDate({day, month, year});

                            const newISOString = convertDateObjectToString({day, month, year});

                            onChange(newISOString);
                            onCommit();
                            if (shouldCloseOnCommit) {
                                setPickerInactive();
                            }

                        }}
                /></CalendarPopup>
            </ReactClickOutside> : null}
            </div>
        </div>
    )
}

export {CalendarPicker};