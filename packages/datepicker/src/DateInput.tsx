import React, {useState, useEffect} from 'react';
import {format, parse} from 'date-fns';
import {Input} from '@cmds/input';

interface DateInputProps {
    onChangeDate: () => void;
    label: string;
    id: string;
    dateValue: string;
    onFocus: () => {};
}

export const DateInput = ({onChangeDate, label, dateValue, id, onFocus}: DateInputProps) => {
    const [inputVal, setInputVal] = useState(dateValue);
    // console.log(dateValue);

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const {key} = event;

        if (key === 'ArrowDown') {
            const focusableElement = document.querySelector('.is-selected.c-datepicker__day--btn');
            if (focusableElement === null) return;
            focusableElement.focus();
        }
    };

    const handleChange = (e) => {
        const inputValue = e.target.value;
        const [day, month, year] = inputValue.split(' ');

        setInputVal(inputValue);

        // const monthIndex = months.findIndex((singleMonth) => {
        //     return singleMonth.includes(month);
        // });

        // //console.log(new Date(parseInt(year), parseInt(month) + 1, parseInt(day)));
        // console.log(new Date(2018, 12, 5));

        // if (isValid(new Date(year, month + 1, day))) {
        //     console.log('!!!');
        // }

        const parsed = parse(`${month}/${day}/${year}`, 'MM/dd/yyyy', new Date());
        const formated = format(parsed, 'YYYY-MM-DD')
            .toLowerCase()
            .replace(' ', '');

        if (formated !== 'invaliddate' && year.length === 4) {
            const dateSplit = formated.split('-');
            const sendDate = {
                day: parseInt(dateSplit[2]),
                month: parseInt(dateSplit[1]) - 1,
                year: parseInt(dateSplit[0]),
            };

            onChangeDate(sendDate);
        }
    };

    useEffect(() => {
        setInputVal(dateValue);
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
                onKeyDown={onKeyDown}
                onChange={handleChange}
                errorBlock={false}
                hideLabel={false}
                required={false}
                showRequiredStar={false}
                type="text"
            />
            <p id="datepicker-sr-msg" className="cmds-g-visuallyhidden">
                Press the down arrow key to select a date.
            </p>
        </div>
    );
};
