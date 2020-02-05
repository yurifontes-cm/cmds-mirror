import React from 'react';
import classNames from 'classnames';
import './Datepicker.scss';

interface CalendarTableProps {
    calendar: [];
    selectedMonth: number;
    selectedYear: number;
    focusable?: boolean;
    isSelectedDate?: () => boolean;
    onButtonKeys?: (DateType) => void;
    isSetDate?: (DateType, isCurrent?: boolean) => void;
    onSelectDate?: (DateType) => void;
}

type DateType = {
    year: number;
    month: number;
    day: number;
};

const daysList = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const CalendarTable = ({
    calendar,
    selectedMonth,
    selectedYear,
    focusable = true,
    isSetDate = () => {},
    onSelectDate = () => {},
    onButtonKeys = () => {},
}: CalendarTableProps) => {
    return (
        <table className="c-datepicker__calendar-table" role="presentation">
            <thead>
                <tr>
                    {daysList.map((dayItem, index) => (
                        <th key={index} className="c-datepicker__weekday">
                            {dayItem.slice(0, 1)}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {calendar.map((row: any, index) => (
                    <tr key={index}>
                        {row.map(({day, siblingMonth}, index) =>
                            siblingMonth ? (
                                <td key={index} />
                            ) : (
                                <td key={index}>
                                    <button
                                        tabIndex={!focusable ? -1 : 0}
                                        className={classNames(
                                            {
                                                'is-selected': isSetDate({
                                                    day,
                                                    month: selectedMonth,
                                                    year: selectedYear,
                                                }),
                                            },
                                            {
                                                'is-current': isSetDate(
                                                    {
                                                        day,
                                                        month: selectedMonth,
                                                        year: selectedYear,
                                                    },
                                                    true
                                                ),
                                            },
                                            'c-datepicker__day--btn'
                                        )}
                                        onClick={
                                            onSelectDate({
                                                day,
                                                month: selectedMonth,
                                                year: selectedYear,
                                            }) as any
                                        }
                                        onKeyDown={
                                            onButtonKeys({
                                                day,
                                                month: selectedMonth,
                                                year: selectedYear,
                                            }) as any
                                        }>
                                        {day}
                                    </button>
                                </td>
                            )
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export {CalendarTable};
