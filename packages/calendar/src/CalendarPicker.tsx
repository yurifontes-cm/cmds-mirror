import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import {Calendar} from './Calendar';
import {CloseIcon} from '@cmds/icon';
import {SimpleDateObject} from './CalendarUtils';
import {FormHint} from '@cmds/form-hint';
import {
    convertDateObjectToISOString,
    convertISOStringToDateObject,
    getDefaultDate,
    isISOStringValid,
    isDateDisabled,
    getViewportDirection,
    getViewportData,
} from './CalendarUtils';
import {CalendarPopup} from './CalendarPopup';
import {Input} from '@solar/react-input';
import './CalendarPicker.scss';

export interface ValidationMessage {
    isValid: boolean;
    // equivalent to error is not success
    response: 'success' | 'invalid' | 'disabled' | 'empty';
}

export interface CustomDateFormat {
    placeholder: string;
    // take any string and convert to `{day, month year}`
    formatInput: (dateString: string) => {
        day: number;
        month: number;
        year: number;
    };
    // take `{day, month year}` and convert to your string output
    formatOutput: (dateObject: {day: number; month: number; year: number}) => string;
    // takes the date string and returns a boolean for validity
    validFunction: (dateString: string) => boolean;
}

interface CalendarPickerProps {
    /** Custom format for the calendar picker. */
    customFormat?: CustomDateFormat;
    /** Custom function to disable specific days */
    disabledDatesBy?: (date: SimpleDateObject) => boolean;
    /** A date object `{day, month, year}` of dates to disable before.  */
    disabledDatesBefore?: SimpleDateObject;
    /** A date object `{day, month, year}` of dates to disable after. */
    disabledDatesAfter?: SimpleDateObject;
    /** Allows showing more than one month, defaults to one. */
    numberOfMonths?: 'one' | 'two';
    /** Allows for setting the picker active externally */
    isCalendarExternallyActive?: boolean;
    /** Enables a clickable clear button to clear the input  */
    isClearable?: boolean;
    /** Shows the navigation arrow for the previous month */
    isMonthNavigationPreviousVisible?: boolean;
    /** Shows the navigation arrow for the next month */
    isMonthNavigationNextVisible?: boolean;
    /** A unique identifier for the component. Adds a qa hook. */
    id: string;
    /** Allows for setting different formats */
    format?: 'iso';
    /** Sets the error message, dependant on `isInvalid`. */
    errorMessage?: string;
    /** Specifies the maximum number of characters allowed in the Input. */
    maxLength?: number;
    /** Signals that the component is in an invalid state. */
    isInvalid?: boolean;
    /** Provides a label for the component. Hide with hideLabel. */
    label: string;
    /** Visually hides the label. */
    hideLabel?: boolean;
    /** Date string pased to the component, format YYYY-MM-DD */
    date: string;
    /** Specifies whether the picker should close when you make a selection, defaults to true */
    shouldCloseOnCommit?: boolean;
    /** A function that is called when a date change in the component is detected. */
    onChange: (date: string, {isValid, response}: ValidationMessage) => void;
    /** A function that is called the picker should open - to be used with `isExternallyActive`. */
    onOpenPicker?: () => void;
    /** A function that is called the picker should close - to be used with `isExternallyActive`. */
    onClosePicker?: () => void;
    /** A function that is called whenever a date commitment event has happend - such as the enter key or a selection in the picker */
    onCommit?: (date: string, {isValid, response}: ValidationMessage) => void;
    /** Explicitly creates a qa hook with qa- instead of using the auto-generated qa hook. */
    qaOverride?: string;
}

const CalendarPicker = ({
    isCalendarExternallyActive,
    qaOverride,
    id,
    date,
    onChange,
    isInvalid = false,
    isClearable = false,
    isMonthNavigationPreviousVisible = true,
    isMonthNavigationNextVisible = true,
    errorMessage = '',
    format = 'iso',
    customFormat,
    label,
    maxLength = 10,
    hideLabel = false,
    onClosePicker = () => {},
    onOpenPicker = () => {},
    onCommit = () => {},
    numberOfMonths = 'one',
    shouldCloseOnCommit = true,
    disabledDatesBefore,
    disabledDatesAfter,
    disabledDatesBy,
}: CalendarPickerProps) => {
    const dateFormats = {
        iso: {
            // placeholder for format
            placeholder: 'yyyy-mm-dd',
            // format whatever input we want to a date object
            formatInput: convertISOStringToDateObject,
            // format output - a date object to whatever we want
            formatOutput: convertDateObjectToISOString,
            // determine if an input is valid
            validFunction: isISOStringValid,
        },
    };

    const dateSetting = customFormat || dateFormats[format];

    const inputRef = useRef<HTMLInputElement>(null);

    const popupRef = useRef<HTMLDivElement>(null);

    const dateDefaults = getDefaultDate();

    const [isCalendarPickerActive, setCalendarPickerActive] = useState(false);

    const [pickerVerticalDirection, setPickerVerticalDirection] = useState('bottom');
    const [pickerHorizontalDirection, setPickerHorizontalDirection] = useState('left');

    const [calendarDate, setCalendarDate] = useState({
        day: dateDefaults.dateObject.day,
        month: dateDefaults.dateObject.month,
        year: dateDefaults.dateObject.year,
    });

    useEffect(() => {
        const newDateObject = dateSetting.formatInput(date);

        setCalendarDate(newDateObject as any);
    }, [date]);

    const getValidity = (update: string): ValidationMessage => {
        if (update === '') {
            return {isValid: false, response: 'empty'};
        }

        if (update !== '' && !dateSetting.validFunction(update)) {
            return {isValid: false, response: 'invalid'};
        }

        if (
            update !== '' &&
            isDateDisabled(dateSetting.formatInput(update), {disabledDatesBefore, disabledDatesAfter, disabledDatesBy})
        ) {
            return {isValid: false, response: 'disabled'};
        }

        return {isValid: true, response: 'success'};
    };

    const handleCommit = (update: string) => {
        const validity = getValidity(update);

        onCommit(update, validity);
    };

    const activeProperty =
        isCalendarExternallyActive !== undefined ? isCalendarExternallyActive : isCalendarPickerActive;

    // centralized handle date change transformation from the input and the calendar
    const handleDateChange = (newDate: string) => {
        const validity = getValidity(newDate);

        // check if the date is valid
        onChange(newDate, validity);
    };

    const setPickerActive = () => {
        setCalendarPickerActive(true);
        onOpenPicker();
    };

    const setPickerInactive = () => {
        setCalendarPickerActive(false);
        onClosePicker();
    };

    const setPickerInactiveAndFocus = () => {
        setCalendarPickerActive(false);

        if (inputRef && inputRef.current) {
            inputRef.current.focus();
        }
        onClosePicker();
    };

    const clearDate = () => {
        handleDateChange('');
        handleCommit('');
        setPickerInactiveAndFocus();
    };

    const getVerticalDirection = ({hasSpaceTop, hasSpaceBottom}: {hasSpaceTop: boolean; hasSpaceBottom: boolean}) => {
        // in all cases if there isn't space at the top, don't open top (including if theres no space bottom)
        if (!hasSpaceTop) {
            return 'bottom';
        }

        // in the one case where there is space top, and no space bottom open top
        if (!hasSpaceBottom) {
            return 'top';
        }

        return 'bottom';
    };

    const getHorizontalDirection = ({hasSpaceLeft, hasSpaceRight}: {hasSpaceLeft: boolean; hasSpaceRight: boolean}) => {
        if (!hasSpaceRight && !hasSpaceLeft) {
            // open from left, a future adaptation of this could be to open from middle
            return 'left';
        }

        if (!hasSpaceRight) {
            // open from right
            return 'right';
        }

        // open from left
        return 'left';
    };

    const getViewportDirections = () => {
        const popupElement = popupRef.current;

        const triggerElement = inputRef.current;

        if (!popupElement || !triggerElement) {
            return undefined;
        }

        const viewportData = getViewportData(popupRef.current, inputRef.current);

        const {hasSpaceLeft, hasSpaceRight, hasSpaceBottom, hasSpaceTop} = viewportData;

        const vertical = getVerticalDirection({hasSpaceTop, hasSpaceBottom});

        const horizontal = getHorizontalDirection({hasSpaceLeft, hasSpaceRight});

        return {
            vertical,
            horizontal,
        };
    };

    useEffect(() => {
        const viewportDirections = getViewportDirections();

        if (viewportDirections) {
            const {vertical, horizontal} = viewportDirections;

            setPickerHorizontalDirection(horizontal);
            setPickerVerticalDirection(vertical);
        }
    }, [activeProperty]);

    return (
        <div
            className={classNames({
                'cmds-calendarpicker': true,
                [`cmds-calendarpicker--is-invalid`]: isInvalid,
                [`cmds-calendarpicker--is-clearable`]: isClearable,
                [`js-calendarpicker-${id}`]: true,
                [`cmds-calendarpicker-${id}`]: true,
                [`cmds-calendarpicker--viewport-${pickerVerticalDirection}`]: pickerVerticalDirection,
                [`cmds-calendarpicker--viewport-${pickerHorizontalDirection}`]: pickerHorizontalDirection,
                [`qa-calendarpicker-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}>
            <label
                htmlFor={`cmds-calendar-picker-input-${id}`}
                className={classNames({
                    'cmds-g-visuallyhidden': hideLabel,
                    'cmds-label': true,
                })}>
                {label}
            </label>

            <div className="cmds-calendarpicker__inner">
                <Input
                    id={`cmds-calendar-picker-input-${id}`}
                    className="cmds-calendar-picker__input"
                    placeholder={dateSetting.placeholder}
                    ref={inputRef}
                    maxLength={maxLength}
                    type="text"
                    autoCorrect="off"
                    spellCheck="false"
                    value={date}
                    onKeyDown={(event) => {
                        const {key} = event;

                        if (key === 'Enter' && date !== '') {
                            setPickerInactiveAndFocus();
                            handleCommit(date);
                        }

                        if ((key === 'Enter' && date === '') || key === 'ArrowDown') {
                            setPickerActive();
                        }

                        if (key === 'ArrowDown' || key === 'ArrowUp') {
                            event.preventDefault();
                            const currentCalendar = document.querySelector(`.js-calendarpicker-${id}`) as HTMLElement;
                            const activeDate = currentCalendar.querySelector(
                                `.cmds-calendar__day-button.is-keyboard-active`
                            );

                            if (activeDate) {
                                (activeDate as HTMLButtonElement).focus();
                            }
                        }

                        if (key === 'Escape' && document.activeElement!.isSameNode(inputRef.current)) {
                            clearDate();
                        }

                        if (key === 'Tab' && event.shiftKey) {
                            setPickerInactive();
                        }
                    }}
                    onClick={() => {
                        setPickerActive();
                    }}
                    onChange={(event) => {
                        const {currentTarget} = event;
                        const {value} = currentTarget;

                        handleDateChange(value);
                    }}
                />
                <p id={`cmds-calendarpicker-${id}-screenreader-message`} className="cmds-g-visuallyhidden">
                    Press the down arrow key to select a date. Press enter to select a date. Press escape to cancel.
                </p>
                {isClearable && date !== '' ? (
                    <div className="cmds-calendarpicker__clear">
                        <button
                            className="cmds-calendarpicker__clear-button qa-cmds-calendar-clear-button"
                            type="button"
                            onClick={() => {
                                clearDate();
                            }}>
                            <CloseIcon color="#717a8a" size="small" />
                            <span className="cmds-g-visuallyhidden">Clear the currently selected date</span>
                        </button>
                    </div>
                ) : null}
                {Boolean(errorMessage && isInvalid) && (
                    <FormHint
                        block={true}
                        description={''}
                        errorMessage={errorMessage}
                        id={`cmds-calendarpicker-${id}-hint`}
                        isInvalid={isInvalid}
                    />
                )}
                {activeProperty ? (
                    <ReactClickOutside
                        excludeSelectors={[`#cmds-calendar-picker-input-${id}`]}
                        id={`click-calendarpicker-${id}`}
                        callback={() => {
                            handleCommit(date);
                            setPickerInactive();
                        }}>
                        <CalendarPopup
                            ref={popupRef}
                            onClose={(key) => {
                                if (key === 'Escape') {
                                    setPickerInactiveAndFocus();
                                }
                                if (key === 'Tab') {
                                    setPickerInactive();
                                }
                            }}>
                            <Calendar
                                id={`cmds-calendar-picker-calendar-${id}`}
                                numberOfMonths={numberOfMonths}
                                date={calendarDate}
                                isSiblingMonthsVisible={true}
                                isMonthNavigationNextVisible={isMonthNavigationNextVisible}
                                isMonthNavigationPreviousVisible={isMonthNavigationPreviousVisible}
                                disabledDatesBy={disabledDatesBy}
                                disabledDatesBefore={disabledDatesBefore}
                                disabledDatesAfter={disabledDatesAfter}
                                type="single-date"
                                onSelectDate={({day, month, year}) => {
                                    setCalendarDate({day: day as any, month: month as any, year});

                                    const newOutputString = dateSetting.formatOutput({day, month, year});

                                    handleDateChange(newOutputString);
                                    handleCommit(newOutputString);
                                    if (shouldCloseOnCommit) {
                                        setPickerInactiveAndFocus();
                                    }
                                }}
                            />
                        </CalendarPopup>
                    </ReactClickOutside>
                ) : null}
            </div>
        </div>
    );
};

export {CalendarPicker};
