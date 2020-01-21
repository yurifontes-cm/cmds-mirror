import React, {useState, useEffect} from 'react';
import {format, formatISO, parse} from 'date-fns';
import {Input} from '@cmds/input';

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
}: DateInputProps) => {
    const [inputVal, setInputVal] = useState(dateValue);
    const [isError, setIsError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const {key} = event;

        // close the calendar with esc
        if (key === 'Escape') {
            closeCal();
            return;
        }

        if (key === 'ArrowDown') {
            const focusableElement = document.querySelector('.is-selected.c-datepicker__day--btn');

            // if (focusableElement === null) return;
            // focusableElement.focus();
            console.log('DateInput:', id);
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

            // onChangeDate(sendDate);
        } catch (error) {
            if (inputValue !== '') {
                setErrorMessage(validateErrorMessage);
                setIsError(true);
            }
        }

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

    useEffect(() => {
        try {
            const [year, month, day] = dateValue.split('-');
            const dateFormatted = format(new Date(parseInt(year), parseInt(month) - 1, parseInt(day)), 'yyyy-MM-dd');
            setInputVal(dateFormatted);
        } catch (err) {
            console.log(err);
        }
    }, [dateValue]);

    return (
        <div className="c-datepicker__input-wrapper">
            <Input
                aria-label={label}
                name={id}
                id={id}
                label={label}
                autoComplete="off"
                value={inputVal}
                onFocus={onFocus}
                onBlur={() => {
                    onBlur(inputVal);
                }}
                maxLength={10}
                onKeyDown={onKeyDown}
                onChange={handleChange}
                errorBlock={false}
                errorMessage={errorMessage}
                isInvalid={isError}
                hideLabel={false}
                required={false}
                showRequiredStar={false}
                type="text"
                placeholder="yyyy-mm-dd"
            />
            <p id="datepicker-sr-msg" className="cmds-g-visuallyhidden">
                Press the down arrow key to select a date.
            </p>
        </div>
    );
};
