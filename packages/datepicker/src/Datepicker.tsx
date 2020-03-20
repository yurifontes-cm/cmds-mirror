import React, {useState, useEffect, useRef, Fragment} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {createCalendarBase, generateCalendarTableArray, getLastDayIndex} from './utils/calendarUtils';
import {dateObjectToState} from './utils/dateObjectToState';
import {monthMinMax} from './utils/monthMinMax';
import {CalendarTable} from './CalendarTable';
import {CalendarHeader} from './CalendarHeader';
import {DateInput} from './DateInput';
import {CalendarNav} from './CalendarNav';
import {setDate, isDate, parse} from 'date-fns';

interface DatepickerProps {
    /** Objects with year, month and day. */
    date: DateTypes;
    /** Disable the dates before the date provided. */
    disableDates?: DisableDateTypes;
    /** Visually hides the label. */
    hideLabel?: boolean;
    /** A unique identifier for the component. */
    id: string;
    /** Add a clear icon in the input field. */
    isClearable?: boolean;
    /** Force to enable the error. */
    isDateError: boolean;
    /** Add a blank date by default. It will ignore the date prop. */
    isDateBlank?: boolean;
    /** Provides a label for the component. Hide with `hideLabel`. */
    label: string;
    /** The message when the component gets invalid. */
    validateErrorMessage: string;
    /** Callback function to receive the date selected. */
    onDateChange: (dateObj: CallbackTypes) => void;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
     */
    qaOverride?: string;
}

type DateTypes = {
    year: string;
    month: string;
    day: string;
};

export type DisableDateTypes = {
    past?: {
        year: string;
        month: string;
        day: string;
    };
    future?: {
        year: string;
        month: string;
        day: string;
    };
};

export enum ErrorCodes {
    None = 'none',
    Error = 'error',
    FutureOutOfDate = 'futureOutOfDate',
    PastOutOfDate = 'pastOutOfDate',
}

export type CallbackTypes = {
    id: string;
    year: string;
    month: string;
    day: string;
    jsDate: Date;
    errorCode: ErrorCodes;
};

const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

const displayMonth = (month: number) => {
    return months[month - 1].substr(0, 3);
};

export const displayDate = (date: number) => {
    // IE 11 polyfill for padStart
    if (!String.prototype.padStart) {
        // eslint-disable-next-line
        String.prototype.padStart = function padStart(targetLength, padString) {
            //truncate if number or convert non-number to 0;
            targetLength = targetLength >> 0;
            padString = String(typeof padString !== 'undefined' ? padString : ' ');
            if (this.length > targetLength) {
                return String(this);
            }
            targetLength = targetLength - this.length;
            if (targetLength > padString.length) {
                //append to original to ensure we are longer than needed
                padString += padString.repeat(targetLength / padString.length);
            }
            return padString.slice(0, targetLength) + String(this);
        };
    }

    // safe guard for when `date` is undefined
    if (date === null) {
        return;
    }

    // eslint-disable-next-line
    return date.toString().padStart(2, '0');
};

const getCalDetails = (
    calendar: [],
    selectedMonth: number,
    selectedYear: number,
    direction: 'prev' | 'next' | 'current'
): number[] => {
    const cTable = generateCalendarTableArray(calendar);

    let cSelectedMonth = 0;

    switch (direction) {
        case 'prev':
            cSelectedMonth = monthMinMax(selectedMonth - 1);
            break;
        case 'next':
            cSelectedMonth = monthMinMax(selectedMonth + 1);
            break;
        case 'current':
            cSelectedMonth = selectedMonth;
            break;
        default:
            break;
    }

    const cSelectedDisplayMonth = months[cSelectedMonth] || months[months.length - 1];

    let cSelectedYear = 0;

    if (direction === 'prev') {
        cSelectedYear = cSelectedMonth === 11 ? selectedYear - 1 : selectedYear;
    } else {
        cSelectedYear = cSelectedMonth === 0 ? selectedYear + 1 : selectedYear;
    }

    // get the last day of the prev month
    const [cLastLine] = cTable.slice(-1);
    const cSelectedMonthLastDate = getLastDayIndex(cLastLine);

    return [cTable, cSelectedMonth, cSelectedDisplayMonth, cSelectedYear, cSelectedMonthLastDate];
};

/**
 * The currentDate, currentMonth, currentYear is the value choosen and displayed in the input field.
 * The selectedDate, selectedMonth, selectedYear is the value selected and updated with the keyboard keys.
 */
const Datepicker = ({
    date: rawDate,
    isDateBlank,
    isDateError,
    hideLabel,
    validateErrorMessage,
    label,
    id,
    disableDates,
    isClearable,
    onDateChange,
    qaOverride,
}: DatepickerProps) => {
    const date = {
        year: rawDate.year,
        month: displayDate(parseInt(rawDate.month, 10)),
        day: displayDate(parseInt(rawDate.day, 10)),
    };

    // declare const
    const calId = `${date.year}${date.month}${date.day}-${id}`;

    // declare of refs
    const calendars = useRef<HTMLDivElement>(null);
    const currentCal = useRef<HTMLDivElement>(null);
    const prevCal = useRef<HTMLDivElement>(null);
    const nextCal = useRef<HTMLDivElement>(null);

    // init declaration of the calendar
    const initialCalendar = createCalendarBase({weekNumbers: true} as any);

    // declare states
    // current cal value
    const [isActive, setIsActive] = useState(false);
    const [isError, setIsError] = useState(isDateError);
    const [isClearActive, setIsClearActive] = useState(false);
    const [inputFlag, setInputFlag] = useState(false);
    const [curCal, setCurCal] = useState(date);
    const [focusFlag, setFocusFlat] = useState(true);
    const [showCal, setShowCal] = useState(false);
    const [curCalSize, setCurCalSize] = useState({});
    const [cal, setCal] = useState(dateObjectToState(initialCalendar, curCal as any));
    const [dateValue, setDateValue] = useState(isDateBlank ? '' : `${date.year}-${date.month}-${date.day}`);
    const [errorMessage, setErrorMessage] = useState(validateErrorMessage);

    const {calendar, selectedMonth, selectedYear, prevCalendar, nextCalendar} = cal;

    // current month
    const [selectedCalendarTable, , selectedDisplayMonth, , selectedMonthLastDate] = getCalDetails(
        calendar,
        selectedMonth,
        selectedYear,
        'current'
    );

    // prev month
    const [
        prevCalendarTable,
        prevSelectedMonth,
        prevSelectedDisplayMonth,
        prevSelectedYear,
        prevSelectedMonthLastDate,
    ] = getCalDetails(prevCalendar, selectedMonth, selectedYear, 'prev');

    // next month
    const [nextCalendarTable, nextSelectedMonth, nextSelectedDisplayMonth, nextSelectedYear] = getCalDetails(
        nextCalendar,
        selectedMonth,
        selectedYear,
        'next'
    );

    // close the calendar
    const closeCal = (alwaysClose?: boolean) => {
        // NOTE: we cannot control the `<Input>` ref so doing this way for now
        if (!isActive && !alwaysClose) {
            return;
        }

        document.querySelector<HTMLDivElement>(`#${id}`)!.focus();
        setShowCal(false);
        setIsActive(false);
    };

    // Triggers when changing to a different month
    const onCalChange = (updatedDay: number, updatedMonth: number, updatedYear: number, direction: 'prev' | 'next') => {
        const changedMonth = direction === 'prev' ? prevSelectedMonth - 1 : nextSelectedMonth + 1;
        const calMonth = monthMinMax(changedMonth);
        let calYear = 0;

        if (direction === 'prev') {
            calYear = calMonth === 11 ? prevSelectedYear - 1 : prevSelectedYear;
        } else {
            calYear = calMonth === 0 ? nextSelectedYear + 1 : nextSelectedYear;
        }

        // update states
        setCal({
            ...cal,
            calendar: initialCalendar({
                year: updatedYear,
                month: updatedMonth,
            }),
            prevCalendar: initialCalendar({
                year: direction === 'prev' ? calYear : selectedYear,
                month: direction === 'prev' ? calMonth : selectedMonth,
            }),
            nextCalendar: initialCalendar({
                year: direction === 'prev' ? selectedYear : calYear,
                month: direction === 'prev' ? selectedMonth : calMonth,
            }),
            selectedDate: updatedDay,
            selectedMonth: updatedMonth,
            selectedYear: updatedYear,
        });

        return;
    };

    const handleInputFocus = () => {
        setShowCal(true);
        setIsActive(true);
    };

    const checkIfNan = (val: string) => {
        return isNaN(parseInt(val, 10)) ? 0 : parseInt(val, 10);
    };

    // Triggers onClick in the input field
    const handleInputBlur = (inputVal: string, event?: string | null) => {
        if (isClearActive) {
            setIsClearActive(false);
            return;
        }

        setTimeout(() => {
            const [year, month, day] = inputVal.split('-');
            let errorCode = ErrorCodes.None;

            // Only return the callback when calendar isn't open except if the event is either click or blur from the input field
            if (showCal || isActive) {
                if (event !== 'click' && event !== 'blur') {
                    return;
                }
            }

            // const jsDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
            const jsDate = parse(`${year}-${month}-${day}`, 'yyyy-MM-dd', new Date());

            // check if date out of range
            if (disableDates) {
                const {past, future} = disableDates;

                // disable future dates
                if (future) {
                    const futureDate = new Date(
                        parseInt(future.year, 10),
                        parseInt(future.month, 10) - 1,
                        parseInt(future.day, 10)
                    );

                    if (jsDate > futureDate) {
                        errorCode = ErrorCodes.FutureOutOfDate;

                        // Keep this line in case we need later when we don't want to return the data if there is any error
                        // return;
                    }
                }

                // disable past dates
                if (past) {
                    const pastDate = new Date(
                        parseInt(past.year, 10),
                        parseInt(past.month, 10) - 1,
                        parseInt(past.day, 10)
                    );

                    if (jsDate < pastDate) {
                        errorCode = ErrorCodes.PastOutOfDate;

                        // Keep this line in case we need later when we don't want to return the data if there is any error
                        // return;
                    }
                }
            }

            const dayConverted = displayDate(checkIfNan(day))!.toString();
            const monthConverted = displayDate(checkIfNan(month))!.toString();
            const yearConverted = checkIfNan(year).toString();

            const isBlankDate = dayConverted === '00' && monthConverted === '00' && yearConverted === '0' && true;

            if (!isBlankDate) {
                setDateValue(`${yearConverted}-${monthConverted}-${dayConverted}`);
            } else {
                setDateValue('');
            }

            if (isNaN(jsDate as any)) {
                errorCode = ErrorCodes.Error;
            }

            onDateChange({
                id,
                day: dayConverted,
                month: monthConverted,
                year: yearConverted,
                jsDate,
                // isDateValid: !isNaN(jsDate as any) || (isBlankDate && true),
                errorCode,
            });

            if (errorCode === 'none') {
                setIsClearActive(false);
                setInputFlag(false);
                setIsActive(false);
                setIsError(false);
            }

            // For blur event, we need to force to close the calendar
            if (event === 'blur') {
                closeCal(true);
            }
        }, 100);
    };

    const updateCalHeight = (ele: HTMLTableElement) => {
        setCurCalSize({
            height: ele.clientHeight + 80,
        });
    };

    // when choosing the date and update the focus on the date in the calendar
    const onSelectDate = (
        {day, month, year}: {day: number; month: number; year: number},
        initCal: boolean,
        inputChange: boolean
    ) => () => {
        setCal({
            ...cal,
            ...(initCal && {
                calendar: initialCalendar({
                    year,
                    month,
                }),
            }),
            selectedDate: day,
            selectedMonth: month,
            selectedYear: year,
            ...(!inputChange && {
                currentDate: day,
                currentMonth: month + 1,
                currentYear: year,
            }),
        });

        // update curCal
        setCurCal({day, month: month + 1, year} as any);

        if (inputChange) {
            setDateValue(`${year.toString()}-${(month + 1).toString()}-${day.toString()}`);

            // tell the input field not to update the target value, the target value will be controlled by its own state (controlled)
            setInputFlag(false);
        } else {
            setDateValue(`${year.toString()}-${displayDate(month + 1)!.toString()}-${displayDate(day)!.toString()}`);

            // tell the input field to update the target value
            setInputFlag(true);
        }

        const jsDate = new Date(year, month, day);

        onDateChange({
            id,
            day: displayDate(day)!.toString(),
            month: displayDate(month + 1)!.toString(),
            year: year.toString(),
            jsDate,
            // isDateValid: !isNaN(jsDate as any) && true,
            errorCode: !isNaN(jsDate as any) ? ErrorCodes.None : ErrorCodes.Error,
        });

        // if choosing the date from the cal and when the date is valid, remove the validation error
        if (inputChange === null) {
            setIsError(false);
        }

        // close the calendar
        if (!inputChange) {
            closeCal();
        }
    };

    // Change date in the input field
    const onChangeDate = (
        {day, month, year}: {day: number; month: number; year: number},
        inputChange: boolean,
        isBlank?: boolean
    ) => {
        handleInputFocus();
        // update the focusFlag first
        setFocusFlat(true);

        const prevCalMonth = monthMinMax(month - 1);

        // when the blank date is provided
        if (isBlank) {
            onDateChange({
                id,
                day: '00',
                month: '00',
                year: '0',
                jsDate: new Date(undefined as any), // it will create an Invalid date
                // isDateValid: true,
                errorCode: ErrorCodes.None,
            });

            setIsError(false);
            closeCal(true);
        } else {
            /**
             * NOTE: The code for returning the callbank as soon as the date is constructed in the format of `yyyy-mm-dd`
             * https://git.campmon.com/CMDS/cmds/pull/1137/commits/eee3362362e6d40cd068107ed09791b83efae643#diff-d42412473ca8fb382cd690cd798ca512R493
             */
        }
    };

    /**
     * Check if same date
     * @param first Date
     * @param second Date
     * @return boolean
     */

    const datesAreOnSameDay = (first: Date, second: Date) =>
        first.getFullYear() === second.getFullYear() &&
        first.getMonth() === second.getMonth() &&
        first.getDate() === second.getDate();

    /**
     * Returns the status of if the current date is in what range of disabled date.
     * The returned value is one of disabledPastOn, disabledPastBefore, disabledFutureOn, disabledFutureBefore
     */

    const checkDisabledDate = (disableDates: DisableDateTypes, jsSelectedDate: Date) => {
        if (disableDates) {
            if (disableDates.past) {
                const jsDisablePastDate = new Date(
                    parseInt(disableDates.past.year),
                    parseInt(disableDates.past.month) - 1,
                    parseInt(disableDates.past.day)
                );

                const jsDisablePastDateOn = new Date(
                    parseInt(disableDates.past.year),
                    parseInt(disableDates.past.month) - 1,
                    parseInt(disableDates.past.day) - 1
                );

                // when the selected date is on the disablePastDate
                if (datesAreOnSameDay(jsDisablePastDateOn, jsSelectedDate)) return 'disabledPastOn';

                // when the selected date is before the disablePastDate
                if (jsDisablePastDate > jsSelectedDate) return 'disabledPastBefore';
            }

            // if disabled future date is passed
            if (disableDates.future) {
                const jsDisableFutureDate = new Date(
                    parseInt(disableDates.future.year),
                    parseInt(disableDates.future.month) - 1,
                    parseInt(disableDates.future.day)
                );

                const jsDisableFutureDateOn = new Date(
                    parseInt(disableDates.future.year),
                    parseInt(disableDates.future.month) - 1,
                    parseInt(disableDates.future.day) + 1
                );

                // when the selected date is on the disableFutureDate
                if (datesAreOnSameDay(jsDisableFutureDateOn, jsSelectedDate)) return 'disabledFutureOn';

                // when the selected date is after the disableFutureDate
                if (jsDisableFutureDate < jsSelectedDate) return 'disabledFutureBefore';
            }
        }
    };

    // set either .is-selected or .is-current in the button
    const isSetDate = ({day, month, year}: {day: number; month: number; year: number}, isCurrent: boolean) => {
        // eslint-disable-next-line
        const {currentDate, currentMonth, currentYear, selectedDate, selectedMonth, selectedYear} = cal;

        const jsSelectedDate = new Date(selectedYear, selectedMonth, selectedDate as any);
        const disabledDateState = checkDisabledDate(disableDates as any, jsSelectedDate);

        const disableDateValues = {
            disabledPastOn: () => {
                if (disableDates && disableDates.past) {
                    return isCurrent
                        ? currentDate === day && currentMonth === month && currentYear === year
                        : day === parseInt(disableDates.past.day) &&
                              month === parseInt(disableDates.past.month) - 1 &&
                              year === parseInt(disableDates.past.year);
                }
            },
            disabledPastBefore: () => {
                if (disableDates && disableDates.past) {
                    return isCurrent
                        ? currentDate === day && currentMonth === month && currentYear === year
                        : day === (selectedDate as any) + 7 && month === selectedMonth && year === selectedYear;
                }
            },
            disabledFutureOn: () => {
                if (disableDates && disableDates.future) {
                    return isCurrent
                        ? currentDate === day && currentMonth === month && currentYear === year
                        : day === parseInt(disableDates.future.day) &&
                              month === parseInt(disableDates.future.month) - 1 &&
                              year === parseInt(disableDates.future.year);
                }
            },
            disabledFutureBefore: () => {
                if (disableDates && disableDates.future) {
                    return isCurrent
                        ? currentDate === day && currentMonth === month && currentYear === year
                        : day === (selectedDate as any) - 7 && month === selectedMonth && year === selectedYear;
                }
            },
            default: () => {
                return isCurrent
                    ? currentDate === day && currentMonth === month && currentYear === year
                    : selectedDate === day && selectedMonth === month && selectedYear === year;
            },
        };

        const getDisableDateVal = (val) => disableDateValues[val] || disableDateValues.default;

        return getDisableDateVal(disabledDateState as any)();

        // if (disableDates) {
        //     const jsSelectedDate = new Date(selectedYear, selectedMonth, selectedDate as any);
        //     const disabledDateState = checkDisabledDate(disableDates, jsSelectedDate);

        //     if (disableDates.past) {
        //         if (disabledDateState === 'disabledPastOn') {
        //             return isCurrent
        //                 ? currentDate === day && currentMonth === month && currentYear === year
        //                 : day === parseInt(disableDates.past.day) &&
        //                       month === parseInt(disableDates.past.month) - 1 &&
        //                       year === parseInt(disableDates.past.year);
        //         }

        //         if (disabledDateState === 'disabledPastBefore') {
        //             return isCurrent
        //                 ? currentDate === day && currentMonth === month && currentYear === year
        //                 : day === (selectedDate as any) + 7 && month === selectedMonth && year === selectedYear;
        //         }
        //     }

        //     if (disableDates.future) {
        //         if (disabledDateState === 'disabledFutureOn') {
        //             return isCurrent
        //                 ? currentDate === day && currentMonth === month && currentYear === year
        //                 : day === parseInt(disableDates.future.day) &&
        //                       month === parseInt(disableDates.future.month) - 1 &&
        //                       year === parseInt(disableDates.future.year);
        //         }

        //         if (disabledDateState === 'disabledFutureBefore') {
        //             return isCurrent
        //                 ? currentDate === day && currentMonth === month && currentYear === year
        //                 : day === (selectedDate as any) - 7 && month === selectedMonth && year === selectedYear;
        //         }
        //     }
        // }

        // return isCurrent
        //     ? currentDate === day && currentMonth === month && currentYear === year
        //     : selectedDate === day && selectedMonth === month && selectedYear === year;
    };

    // when pressed keyboard key on each date
    const onButtonKeys = ({day, month, year}: {day: number; month: number; year: number}) => (
        event: React.KeyboardEvent<HTMLDivElement>
    ) => {
        // update the focusFlag first
        setFocusFlat(false);

        const {key} = event;

        // prevent scroll when pressing arrow buttons
        if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'ArrowLeft' || key === 'ArrowRight') {
            event.preventDefault();
        }

        const arrowControls: {[key: string]: number} = {
            ArrowUp: day - 7,
            ArrowDown: day + 7,
            ArrowLeft: day - 1,
            ArrowRight: day + 1,
        };

        // close the calendar with esc
        if (key === 'Escape') {
            closeCal();
            return;
        }

        if (!arrowControls.hasOwnProperty(key)) {
            return;
        }

        // for current month
        let updatedDay = arrowControls[key];
        let updatedMonth = month;
        let updatedYear = year;

        const jsSelectedDate = new Date(updatedYear, updatedMonth, updatedDay);
        const disabledDateState = checkDisabledDate(disableDates as any, jsSelectedDate);

        // for prev month
        if (updatedDay < 1) {
            updatedDay = prevSelectedMonthLastDate;
            updatedMonth = prevSelectedMonth;
            updatedYear = prevSelectedYear;

            if (disabledDateState !== 'disabledPastOn' && disabledDateState !== 'disabledPastBefore') {
                onCalChange(updatedDay, updatedMonth, updatedYear, 'prev');
            }
        } else if (updatedDay > selectedMonthLastDate) {
            updatedDay = 1;
            updatedMonth = nextSelectedMonth;
            updatedYear = nextSelectedYear;

            if (disabledDateState !== 'disabledFutureOn' && disabledDateState !== 'disabledFutureBefore') {
                onCalChange(updatedDay, updatedMonth, updatedYear, 'next');
            }
        } else {
            // update cal state
            setCal({
                ...cal,
                selectedDate: updatedDay,
                selectedMonth: updatedMonth,
                selectedYear: updatedYear,
            });
        }
    };

    const handlePrevious = () => {
        onCalChange(prevSelectedMonthLastDate, prevSelectedMonth, prevSelectedYear, 'prev');
    };

    const handleNext = () => {
        onCalChange(1, nextSelectedMonth, nextSelectedYear, 'next');
    };

    const handleClickOutside = () => {
        closeCal();
    };

    const handleClearClick = () => {
        // Had to delay to async this last in the queue
        setTimeout(() => {
            setIsClearActive(true);
            setInputFlag(true);
            setIsError(false);
            setDateValue('');
            handleInputBlur('', 'blur');
        }, 100);
    };

    /**
     * Use miltiple useEffect for seperating its own logic
     * https://reactjs.org/docs/hooks-effect.html#tip-use-multiple-effects-to-separate-concerns
     */

    // requires this when press keys and updated the state, it will do the focus.
    useEffect(() => {
        if (focusFlag) {
            return;
        }

        const focusableElement = document.querySelector<HTMLButtonElement>('.is-selected.cmds-datepicker__day--btn');

        if (!focusableElement || !focusableElement.classList.contains('is-selected')) {
            return;
        }

        focusableElement.focus();
    });

    // set the initial height of the calendar
    // mark the current date in the calendar
    useEffect(() => {
        if (!currentCal.current) {
            return;
        }

        // update height
        updateCalHeight(currentCal.current.querySelector('.cmds-datepicker__calendar-table') as any);

        // mark the current date
        setCal({
            ...cal,
            currentDate: parseInt(curCal.day as any, 10),
            currentMonth: parseInt(curCal.month as any, 10) - 1,
            currentYear: parseInt(curCal.year as any, 10),
        });
    }, [showCal]);

    // Update the calendar height when moved to prev/next calendar
    useEffect(() => {
        if (!currentCal.current) {
            return;
        }

        updateCalHeight(currentCal.current.querySelector<HTMLTableElement>('.cmds-datepicker__calendar-table') as any);
    }, [cal]);

    // Update the error message
    useEffect(() => {
        setErrorMessage(validateErrorMessage);
        setIsError(isDateError);
    }, [validateErrorMessage]);

    // Update the error flag
    useEffect(() => {
        setIsError(isDateError);
    });

    // classNames
    const datepickerClassNames = classNames({
        'cmds-datepicker': true,
        [`qa-${qaOverride}`]: qaOverride,
        'has-no-label': hideLabel,
    });

    return (
        <ReactClickOutside id={`datepicker-${calId}`} callback={handleClickOutside}>
            <div className={datepickerClassNames}>
                <div className="cmds-datepicker__input-wrapper">
                    <DateInput
                        onDateChange={onDateChange}
                        onChangeDate={onChangeDate}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                        validateErrorMessage={errorMessage}
                        id={id}
                        label={label}
                        hideLabel={hideLabel || false}
                        dateValue={dateValue}
                        closeCal={closeCal}
                        inputFlag={inputFlag}
                        isError={isError}
                        setIsError={setIsError}
                        disableDates={disableDates}
                    />
                    {isClearable && dateValue !== '' && (
                        <div className="cmds-datepicker__clear">
                            <Button id="clear" isIconOnly={true} onClick={handleClearClick}>
                                <CloseIcon color="#717a8a" size="small" />
                            </Button>
                        </div>
                    )}
                </div>
                {showCal && (
                    <Fragment>
                        <CalendarNav onPrevious={handlePrevious} onNext={handleNext} />
                        <div style={curCalSize} className="cmds-datepicker__calendars-view">
                            <div ref={calendars} className="cmds-datepicker__calendars">
                                <div ref={prevCal} className="cmds-datepicker__calendar">
                                    <CalendarHeader monthTitle={`${prevSelectedDisplayMonth} ${prevSelectedYear}`} />
                                    <CalendarTable
                                        selectedMonth={prevSelectedMonth}
                                        selectedYear={prevSelectedYear}
                                        calendar={prevCalendarTable as any}
                                        focusable={false}
                                        disableDates={disableDates}
                                    />
                                </div>
                                <div ref={currentCal} className="cmds-datepicker__calendar">
                                    <CalendarHeader monthTitle={`${selectedDisplayMonth} ${selectedYear}`} />
                                    <CalendarTable
                                        calendar={selectedCalendarTable as any}
                                        selectedMonth={selectedMonth}
                                        selectedYear={selectedYear}
                                        isSetDate={isSetDate as any}
                                        onSelectDate={onSelectDate as any}
                                        onButtonKeys={onButtonKeys}
                                        disableDates={disableDates}
                                    />
                                </div>
                                <div ref={nextCal} className="cmds-datepicker__calendar">
                                    <CalendarHeader monthTitle={`${nextSelectedDisplayMonth} ${nextSelectedYear}`} />
                                    <CalendarTable
                                        selectedMonth={nextSelectedMonth}
                                        selectedYear={nextSelectedYear}
                                        calendar={nextCalendarTable as any}
                                        focusable={false}
                                        disableDates={disableDates}
                                    />
                                </div>
                            </div>
                        </div>
                    </Fragment>
                )}
            </div>
        </ReactClickOutside>
    );
};

export {Datepicker};
