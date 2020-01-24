import React, {useState, useEffect} from 'react';
import {format, formatISO, parse} from 'date-fns';
import {Input} from '@cmds/input';
import {displayDate} from './Datepicker';

interface DateInputProps {
    onChangeDate: () => void;
    validateErrorMessage: string;
    label: string;
    id: string;
    dateValue: string;
    onFocus: () => {};
    onBlur: () => {};
    closeCal();
}

export const DateInput = ({
    onChangeDate,
    label,
    dateValue,
    id,
    validateErrorMessage,
    onFocus,
    onBlur,
    closeCal,
    inputFlag,
    isError,
    setIsError,
}: DateInputProps) => {
    const [inputVal, setInputVal] = useState(dateValue);
    // const [isError, setIsError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const {key} = event;

        // close the calendar with esc
        if (key === 'Escape') {
            closeCal();
            return;
        }

        if (key === 'Enter') {
            handleBlur();
            closeCal();
            return;
        }

        // setTimeout(() => {
        //     // if (document.activeElement.id !== id && key === 'Tab') {
        //     if (event.shiftKey && key === 'Tab') {
        //         console.log('!!');
        //         closeCal(true);
        //     }
        // }, 100);

        if (event.shiftKey && key === 'Tab') {
            closeCal();
        }

        if (key === 'ArrowDown') {
            const focusableElement = document.querySelector('.is-selected.c-datepicker__day--btn');

            // if (focusableElement === null) return;
            // focusableElement.focus();
            // console.log('DateInput:', id);
            if (focusableElement === null) {
                onFocus();
            } else {
                focusableElement.focus();
            }
        }
    };

    const handleChange = (e) => {
        const inputValue = e.target.value;
        // const [day, month, year] = inputValue.split(' ');
        const [year, month, day] = inputValue.split('-');

        // const parsed = parse(`${month}/${day}/${year}`, 'MM/dd/yyyy', new Date());
        // const parsed = parse(`${year}-${month}-${day}`, 'MM/dd/yyyy', new Date());
        // const parsed = `${year}-${month}-${day}`;
        const parsed = parse(`${year}-${month}-${day}`, 'yyyy-MM-dd', new Date());

        // console.log('parsed', parsed);

        // const formatted = format(parsed, 'YYYY-MM-dd')
        //     .toLowerCase()
        //     .replace(' ', '');

        // const formatted = format(new Date(parseInt(year), parseInt(month), parseInt(day)), 'yyyy-MM-dd')
        //     .toLowerCase()
        //     .replace(' ', '');

        if (inputValue.length !== 10) {
            setInputVal(inputValue);
            return;
        }

        try {
            const [yearFormatted, monthFormatted, dayFormatted] = format(parsed, 'yyyy-MM-dd')
                // const [yearFormatted, monthFormatted, dayFormatted] = format(new Date(year, month, day), 'yyyy-MM-dd')
                .toLowerCase()
                .replace(' ', '')
                .split('-');

            // if (monthFormatted.length !== 2 || dayFormatted.length !== 2) return;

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
            }
        }

        // console.log('handleChange', inputValue);

        setInputVal(inputValue);

        // if (formatted !== 'invaliddate' && year.length === 4) {
        // if (formatted !== 'invaliddate' && year.length === 4) {
        //     // const dateSplit = formatted.split('-');
        //     // const sendDate = {
        //     //     day: parseInt(dateSplit[2]),
        //     //     month: parseInt(dateSplit[1]) - 1,
        //     //     year: parseInt(dateSplit[0]),
        //     // };

        //     const sendDate = {
        //         day: parseInt(day),
        //         // month: parseInt(month) - 1,
        //         month: parseInt(month),
        //         year: parseInt(year),
        //     };

        //     setErrorMessage('');
        //     setIsError(false);

        //     onChangeDate(sendDate);
        // } else {
        //     // update input style
        //     setErrorMessage(validateErrorMessage);
        //     setIsError(true);
        // }
    };

    const handleBlur = () => {
        const [year, month, day] = inputVal.split('-');
        const newDateValue = `${year}-${displayDate(month)}-${displayDate(day)}`;
        setInputVal(newDateValue);
        onBlur(inputVal);
    };

    const handleInputVal = () => {
        // console.log('handleInputVal', inputVal);
        const [year, month, day] = inputVal.split('-');
        if (month == null || day == null) {
            return inputVal;
        } else {
            const monthSplit = month.split('');
            const daySplit = day.split('');

            return inputVal;

            // if (monthSplit[0] === '0' || daySplit[0] === '0') {
            // console.log('split', daySplit[0]);
            // console.log('length', daySplit.length);
            console.log(inputVal);
            if (monthSplit.length < 2 || daySplit.length < 2 || monthSplit[0] === '0' || daySplit[0] === '0') {
                console.log('keep');
                return inputVal;
            } else {
                const newDateValue = `${year}-${displayDate(month)}-${displayDate(day)}`;
                console.log('change');
                return newDateValue;
            }
        }
    };

    useEffect(() => {
        // try {
        //     // const [year, month, day] = dateValue.split('-');
        //     // const dateFormatted = format(new Date(parseInt(year), parseInt(month) - 1, parseInt(day)), 'yyyy-MM-dd');
        //     // setInputVal(dateFormatted);
        //     // console.log(dateFormatted);
        //     // format checking: the month and the day should be 2 digits (e.g., 02, 13)
        //     // if (month.length !== 2 || day.length !== 2) return;
        //     // const newDateValue = `${year}-${displayDate(month)}-${displayDate(day)}`;
        //     // console.log('useEffect', dateValue);
        //     if (inputFlag) setInputVal(dateValue);
        //     // setInputVal(dateValue);
        // } catch (err) {
        //     console.log(err);
        // }

        if (inputFlag) setInputVal(dateValue);
    }, [dateValue]);

    return (
        <div className="c-datepicker__input-wrapper">
            <Input
                aria-label={label}
                name={id}
                id={id}
                label={label}
                autoComplete="off"
                // value={inputVal}
                value={handleInputVal()}
                // onFocus={onFocus}
                onBlur={handleBlur}
                maxLength={10}
                onKeyDown={onKeyDown}
                onChange={handleChange}
                errorBlock={false}
                errorMessage={errorMessage}
                isInvalid={isError}
                hideLabel={false}
                required={false}
                showRequiredStar={false}
                onMouseDown={onFocus}
                type="text"
                placeholder="yyyy-mm-dd"
            />
            <p id="datepicker-sr-msg" className="cmds-g-visuallyhidden">
                Press the down arrow key to select a date.
            </p>
        </div>
    );
};
