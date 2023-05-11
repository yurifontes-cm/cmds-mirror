import React, {useState, useEffect, useRef, Fragment, useLayoutEffect} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {
    getJsDate,
    createCalendarBase,
    displayDate,
    getCalDetails,
    checkIfNan,
    checkDisabledDate,
    isSetDate,
} from './utils/calendarUtils';
import {dateObjectToState} from './utils/dateObjectToState';
import {monthMinMax} from './utils/monthMinMax';
import {CalendarTable} from './CalendarTable';
import {CalendarHeader} from './CalendarHeader';
import {DateInput} from './DateInput';
import {CalendarNav} from './CalendarNav';
import {getViewportDetails} from './utils/viewportUtils';

interface DatepickerProps {
    /** Objects with year, month and day. */
    date: DateTypes;
    /** Specifies dates that are disabled in the calendar view. */
    disableDates?: DisableDateTypes;
    /** Visually hides the label. */
    hideLabel?: boolean;
    /** A unique identifier for the component. */
    id: string;
    /** Adds a clear icon in the input field. */
    isClearable?: boolean;
    /** Signals if the component is in an invalid/errored state. */
    isDateError: boolean;
    /** Add a blank date by default. It will ignore the date prop. */
    isDateBlank?: boolean;
    /** Provides a label for the component. Hide with `hideLabel`. */
    label: string;
    /** Sets the error message when the Datepicker is in an invalid state. */
    validateErrorMessage: string;
    /** Callback when the Datepicker closes */
    onClose?: () => void;
    /** Callback function to receive the date selected. */
    onDateChange: (dateObj: CallbackTypes) => void;
    /** Add optional keyboard functionality */
    onKeyChange?: (event: React.KeyboardEvent) => void;
    /** Allows tracking of the value of the date input */
    onInputChange?: (inputValue: string) => void;
    /** Callback when the Datepicker opens */
    onOpen?: () => void;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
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
    Empty = 'empty',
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

interface PopupOffset {
    left: string;
    right: string;
    bottom: string;
    top: string;
}

interface HorizontalPosition {
    right: string;
    left: string;
}

const DATEPICKER_TOP_SPACE = 4;
const DATEPICKER_BOTTOM_SPACE = -20;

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
    onKeyChange = () => {},
    onInputChange = () => {},
    onOpen = () => {},
    onClose = () => {},
    qaOverride,
}: DatepickerProps) => {
    const date = {
        year: rawDate.year,
        month: displayDate(parseInt(rawDate.month, 10)),
        day: displayDate(parseInt(rawDate.day, 10)),
    };

    const datepickerPopupRef = useRef<HTMLDivElement>(null!);
    const datePickerRef = useRef<HTMLDivElement>(null!);

    const [offset, setOffset] = useState<PopupOffset>();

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
        onClose();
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

            const jsDate = getJsDate(year, month, day);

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
                onInputChange('');
            }

            if (isNaN(jsDate as any)) {
                errorCode = ErrorCodes.Error;
            }

            if (inputVal === null || inputVal === '') {
                errorCode = ErrorCodes.Empty;
            }

            onDateChange({
                id,
                day: dayConverted,
                month: monthConverted,
                year: yearConverted,
                jsDate,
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

        onInputChange(`${year.toString()}-${displayDate(month + 1)!.toString()}-${displayDate(day)!.toString()}`);

        onDateChange({
            id,
            day: displayDate(day)!.toString(),
            month: displayDate(month + 1)!.toString(),
            year: year.toString(),
            jsDate,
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
     * Returns the status of if the current date is in what range of disabled date.
     * The returned value is one of disabledPastOn, disabledPastBefore, disabledFutureOn, disabledFutureBefore
     */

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

    const getHorizontalPosition = (viewportDetails: {
        datepickerLeft: number;
        viewportWidth: number;
        pixelsRequiredToOpenLeft: number;
        pixelsRequiredToOpenRight: number;
    }): HorizontalPosition => {
        const {datepickerLeft, viewportWidth, pixelsRequiredToOpenLeft, pixelsRequiredToOpenRight} = viewportDetails;

        // we need to open from the right edge of the trigger
        if (pixelsRequiredToOpenRight >= viewportWidth && pixelsRequiredToOpenLeft >= 0) {
            return {
                right: '0px',
                left: 'auto',
            };
        }

        // there isn't enough room left or right, so we try and open the dialog box on the left edge of the screen
        if (pixelsRequiredToOpenRight >= viewportWidth && pixelsRequiredToOpenLeft < 0) {
            return {
                left: `-${datepickerLeft}px`,
                right: 'auto',
            };
        }

        // we need to open from the left edge of the trigger
        return {
            left: '0px',
            right: 'auto',
        };
    };

    const getViewportOffset = (): PopupOffset | undefined => {
        const popupElement = datepickerPopupRef.current;

        const datepickerElement = datePickerRef.current;

        if (!popupElement || !datepickerElement) {
            return undefined;
        }

        const viewportDetails = getViewportDetails(popupElement, datepickerElement);

        const {viewportHeight, pixelsRequiredToOpenBottom, pixelsRequiredToOpenTop, datepickerHeight} = viewportDetails;

        const defaultTopPosition = `${datepickerHeight + DATEPICKER_TOP_SPACE}px`;
        const defaultBottomPosition = `${datepickerHeight + DATEPICKER_BOTTOM_SPACE}px`;

        const horizontalPosition = getHorizontalPosition(viewportDetails);

        // it should open bottom if it has space to open bottom
        const hasSpaceToOpenBottom = pixelsRequiredToOpenBottom <= viewportHeight;
        // and if there's no space either side
        const hasNoSpaceEitherTopOrBottom = pixelsRequiredToOpenBottom > viewportHeight && pixelsRequiredToOpenTop < 0;

        if (hasSpaceToOpenBottom || hasNoSpaceEitherTopOrBottom) {
            return {
                top: defaultTopPosition,
                bottom: 'auto',
                ...horizontalPosition,
            };
        }

        if (!hasSpaceToOpenBottom) {
            return {
                top: 'auto',
                bottom: defaultBottomPosition,
                ...horizontalPosition,
            };
        }

        return {
            top: defaultTopPosition,
            bottom: 'auto',
            ...horizontalPosition,
        };
    };

    useLayoutEffect(() => {
        if (showCal) {
            const viewportOffset = getViewportOffset();

            if (viewportOffset !== undefined) {
                setOffset(viewportOffset);
            }
        }
    }, [showCal]);

    // set the initial height of the calendar
    // mark the current date in the calendar
    useEffect(() => {
        if (!currentCal.current) {
            return;
        }

        // mark the current date
        setCal({
            ...cal,
            currentDate: parseInt(curCal.day as any, 10),
            currentMonth: parseInt(curCal.month as any, 10) - 1,
            currentYear: parseInt(curCal.year as any, 10),
        });

        // trigger callback if the calendar opens
        if (showCal === true) {
            onOpen();
        }
    }, [showCal]);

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
        [`qa-datepicker-${qaOverride}`]: qaOverride,
        'has-no-label': hideLabel,
    });

    return (
        <ReactClickOutside id={`datepicker-${calId}`} callback={handleClickOutside}>
            <div
                ref={datePickerRef}
                className={datepickerClassNames}
                onKeyDown={(event) => {
                    onKeyChange(event);
                }}>
                <div className="cmds-datepicker__input-wrapper">
                    <DateInput
                        onChangeDate={onChangeDate}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                        onInputChange={onInputChange}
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
                            <Button appearance="none" id="clear" isIconOnly={true} onClick={handleClearClick}>
                                <CloseIcon color="#717a8a" size="small" />
                            </Button>
                        </div>
                    )}
                </div>
                {showCal && (
                    <Fragment>
                        <div
                            style={offset}
                            ref={datepickerPopupRef}
                            className={`qa-cmds-datepicker-calendar-view-${id} cmds-datepicker__calendars-view`}>
                            <CalendarNav onPrevious={handlePrevious} onNext={handleNext} />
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
                                        isSetDate={isSetDate(disableDates, cal) as any}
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
