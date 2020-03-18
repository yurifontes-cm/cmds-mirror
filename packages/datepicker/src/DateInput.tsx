import React, {useState, useEffect, Fragment} from 'react';
import {format, formatISO, parse} from 'date-fns';
import {Input} from '@cmds/input';
import {displayDate, DisableDateTypes, CallbackTypes, ErrorCodes} from './Datepicker';

interface DateInputProps {
    dateValue: string;
    disableDates?: DisableDateTypes;
    hideLabel?: boolean;
    id: string;
    inputFlag: boolean;
    isError: boolean;
    label: string;
    validateErrorMessage: string;
    closeCal: () => void;
    onBlur: (inputVal: string, event?: string | null) => void;
    onChangeDate: ({year, month, day}: ChangeDateTypes, inputChange: boolean, isBlank?: boolean) => void;
    onDateChange: (dateObj: CallbackTypes) => void;
    onFocus: () => void;
    setIsError: (error: boolean) => void;
}

type ChangeDateTypes = {
    year: number;
    month: number;
    day: number;
};

export const DateInput = ({
    dateValue,
    disableDates,
    hideLabel,
    id,
    inputFlag,
    isError,
    label,
    validateErrorMessage,
    closeCal,
    onBlur,
    onChangeDate,
    onDateChange,
    onFocus,
    setIsError,
}: DateInputProps) => {
    const [inputVal, setInputVal] = useState(dateValue);
    const [errorMessage, setErrorMessage] = useState(validateErrorMessage);

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const {key} = event;

        // close the calendar with esc
        if (key === 'Escape') {
            closeCal();
            return;
        }

        if (key === 'Enter') {
            handleBlur('click');
            closeCal();
            return;
        }

        if (event.shiftKey && key === 'Tab') {
            closeCal();
        }

        if (key === 'ArrowDown') {
            event.preventDefault();

            const focusableElement = document.querySelector<HTMLDivElement>('.is-selected.cmds-datepicker__day--btn');

            if (focusableElement === null) {
                onFocus();
            } else {
                focusableElement.focus();
            }
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;

        if (inputValue.length !== 10) {
            setInputVal(inputValue);
            return;
        }

        const [year, month, day] = inputValue.split(/-|\//g);

        const currentDate = new Date(`${year}-${month}-${day}`);
        const parsed = parse(`${year}-${month}-${day}`, 'yyyy-MM-dd', new Date());

        // check disabled dates
        if (disableDates) {
            const {past, future} = disableDates;

            // disable future dates
            if (future) {
                const futureDate = new Date(`${future.year}-${future.month}-${future.day}`);

                if (currentDate > futureDate) {
                    setInputVal(inputValue);
                    setErrorMessage(validateErrorMessage);
                    setIsError(true);

                    // Keep this line for future usage
                    // return the date with errorCode straitaway
                    // onDateChange({
                    //     id,
                    //     day,
                    //     month,
                    //     year,
                    //     jsDate: currentDate,
                    //     errorCode: ErrorCodes.FutureOutOfDate,
                    // });

                    return;
                }
            }

            // disable past dates
            if (past) {
                const pastDate = new Date(`${past.year}-${past.month}-${past.day}`);

                if (currentDate < pastDate) {
                    setInputVal(inputValue);
                    setErrorMessage(validateErrorMessage);
                    setIsError(true);

                    // Keep this line for future usage
                    // return the date with errorCode straitaway
                    // onDateChange({
                    //     id,
                    //     day,
                    //     month,
                    //     year,
                    //     jsDate: currentDate,
                    //     errorCode: ErrorCodes.PastOutOfDate,
                    // });

                    return;
                }
            }
        }

        try {
            const [yearFormatted, monthFormatted, dayFormatted] = format(parsed, 'yyyy-MM-dd')
                .toLowerCase()
                .replace(' ', '')
                .split('-');

            const sendDate = {
                day: parseInt(dayFormatted),
                month: parseInt(monthFormatted) - 1,
                year: parseInt(yearFormatted),
            };

            setErrorMessage('');
            setIsError(false);
            onChangeDate(sendDate, true);
        } catch (error) {
            if (inputValue !== '') {
                setErrorMessage(validateErrorMessage);
                setIsError(true);

                // Keep this line for future usage
                // return the date with errorCode straitaway
                // onDateChange({
                //     id,
                //     day,
                //     month,
                //     year,
                //     jsDate: currentDate,
                //     errorCode: ErrorCodes.Error,
                // });
            }
        }

        setInputVal(inputValue);
    };

    const handleBlur = (event?: string | null) => {
        const [year, month, day] = inputVal.replace(/\//g, '-').split('-');

        const parsed = parse(`${year}-${month}-${day}`, 'yyyy-MM-dd', new Date());

        try {
            const [yearFormatted, monthFormatted, dayFormatted] = format(parsed, 'yyyy-MM-dd')
                .toLowerCase()
                .replace(' ', '')
                .split('-');

            const newDateValue = `${year}-${displayDate(parseInt(month))}-${displayDate(parseInt(day))}`;

            setInputVal(newDateValue);
            onBlur(inputVal, event);
        } catch (error) {
            if (inputVal !== '') {
                setErrorMessage(validateErrorMessage);
                setIsError(true);
                onBlur(inputVal);
            } else {
                onBlur(inputVal);
            }
        }
    };

    useEffect(() => {
        if (inputFlag) setInputVal(dateValue);
    }, [dateValue]);

    // Update the error message
    useEffect(() => {
        setErrorMessage(validateErrorMessage);
    });

    useEffect(() => {
        // safe guard when keypressdown on date (button)
        if (inputVal === '-undefined-undefined') setInputVal('');
    });

    return (
        <Fragment>
            <Input
                aria-label={label}
                name={id}
                id={id}
                label={label}
                autoComplete="off"
                value={inputVal}
                onBlur={handleBlur}
                maxLength={10}
                onKeyDown={onKeyDown}
                onChange={handleChange}
                errorBlock={false}
                errorMessage={errorMessage}
                isInvalid={isError}
                hideLabel={hideLabel}
                required={false}
                showRequiredStar={false}
                onMouseDown={onFocus}
                type="text"
                placeholder="yyyy-mm-dd"
            />
            <p id={`datepicker-sr-msg-${id}`} className="cmds-g-visuallyhidden">
                Press the down arrow key to select a date.
            </p>
        </Fragment>
    );
};
