import React, {useState, useEffect, Fragment} from 'react';
import {DateTime} from 'luxon';
import {Input} from '@cmds/input';
import {DisableDateTypes, CallbackTypes} from './Datepicker';
import {displayDate} from './utils/calendarUtils';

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
    onInputChange: (inputValue: string) => void;
    onBlur: (inputVal: string, event?: string | null) => void;
    onChangeDate: ({year, month, day}: ChangeDateTypes, inputChange: boolean, isBlank?: boolean) => void;
    onFocus: () => void;
    setIsError: (error: boolean) => void;
}

type ChangeDateTypes = {
    year: number;
    month: number;
    day: number;
};

const toInt = (numString: string) => parseInt(numString, 10);

export const DateInput = ({
    dateValue,
    disableDates,
    hideLabel,
    id,
    inputFlag,
    onInputChange = () => {},
    isError,
    label,
    validateErrorMessage,
    closeCal,
    onBlur,
    onChangeDate,
    onFocus,
    setIsError,
}: DateInputProps) => {
    const [inputVal, setInputVal] = useState(dateValue);
    const [errorMessage, setErrorMessage] = useState(validateErrorMessage);

    const handleChange = (e: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = e;
        const {value} = currentTarget;

        onInputChange(value);

        if (value.length !== 10) {
            setInputVal(value);
            return;
        }

        const [year, month, day] = value.split(/-|\//g);

        const currentDate = new Date(`${year}-${month}-${day}`);
        const parsed = DateTime.fromFormat(`${year}-${month}-${day}`, 'yyyy-MM-dd');

        // check disabled dates
        if (disableDates) {
            const {past, future} = disableDates;

            // disable future dates
            if (future) {
                const futureDate = new Date(`${future.year}-${future.month}-${future.day}`);

                if (currentDate > futureDate) {
                    setInputVal(value);
                    setErrorMessage(validateErrorMessage);
                    setIsError(true);

                    /**
                     * NOTE: The code for `returning the date with errorCode straitaway`
                     * https://git.campmon.com/CMDS/cmds/pull/1137/commits/eee3362362e6d40cd068107ed09791b83efae643#diff-be4f2012f6607e9e5b6f9918e8f792ffR106
                     */

                    return;
                }
            }

            // disable past dates
            if (past) {
                const pastDate = new Date(`${past.year}-${past.month}-${past.day}`);

                if (currentDate < pastDate) {
                    setInputVal(value);
                    setErrorMessage(validateErrorMessage);
                    setIsError(true);

                    /**
                     * NOTE: The code for `returning the date with errorCode straitaway`
                     * https://git.campmon.com/CMDS/cmds/pull/1137/commits/eee3362362e6d40cd068107ed09791b83efae643#diff-be4f2012f6607e9e5b6f9918e8f792ffR130
                     */

                    return;
                }
            }
        }

        try {
            const [yearFormatted, monthFormatted, dayFormatted] = parsed
                .toFormat('yyyy-MM-dd')
                .toLowerCase()
                .replace(' ', '')
                .split('-');

            const sendDate = {
                day: toInt(dayFormatted),
                month: toInt(monthFormatted) - 1,
                year: toInt(yearFormatted),
            };

            setErrorMessage('');
            setIsError(false);
            onChangeDate(sendDate, true);
        } catch (error) {
            if (value !== '') {
                setErrorMessage(validateErrorMessage);
                setIsError(true);

                /**
                 * NOTE: The code for `returning the date with errorCode straitaway`
                 * https://git.campmon.com/CMDS/cmds/pull/1137/commits/eee3362362e6d40cd068107ed09791b83efae643#diff-be4f2012f6607e9e5b6f9918e8f792ffR166
                 */
            }
        }

        setInputVal(value);
    };

    const handleBlur = (event?: string | null) => {
        const [year, month, day] = inputVal.replace(/\//g, '-').split('-');

        const parsed = DateTime.fromFormat(`${year}-${month}-${day}`, 'yyyy-MM-dd');

        try {
            const [yearFormatted, monthFormatted, dayFormatted] = parsed
                .toFormat('yyyy-MM-dd')
                .toLowerCase()
                .replace(' ', '')
                .split('-');

            const newDateValue = `${year}-${displayDate(toInt(month))}-${displayDate(toInt(day))}`;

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

    useEffect(() => {
        if (inputFlag) {
            setInputVal(dateValue);
        }
    }, [dateValue]);

    // Update the error message
    useEffect(() => {
        setErrorMessage(validateErrorMessage);
    });

    useEffect(() => {
        // safe guard when keypressdown on date (button)
        if (inputVal === '-undefined-undefined') {
            setInputVal('');
        }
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
                onBlur={handleBlur as any}
                maxLength={10}
                onKeyDown={onKeyDown}
                onChange={handleChange}
                errorMessage={errorMessage}
                isInvalid={isError}
                hideLabel={hideLabel}
                required={false}
                // @ts-expect-error: @cmds/input Props type doesn't declare onMouseDown but the underlying input accepts it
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
