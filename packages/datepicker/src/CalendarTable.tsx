import React from 'react';
import classNames from 'classnames';
import {DisableDateTypes} from './Datepicker';
import {displayDate, daysList} from './utils/calendarUtils';
import './Datepicker.scss';

interface CalendarTableProps {
    calendar: [];
    selectedMonth: number;
    selectedYear: number;
    focusable?: boolean;
    disableDates?: DisableDateTypes;
    isSelectedDate?: () => boolean;
    onButtonKeys?: ({year, month, day}: DateType) => void;
    isSetDate?: ({year, month, day}: DateType, isCurrent?: boolean) => void;
    onSelectDate?: ({year, month, day}: DateType) => void;
}

type DateType = {
    year: number;
    month: number;
    day: number;
};

type SelectedDateType = {
    selectedYear: number;
    selectedMonth: number;
    day: number;
};

const toInt = (numString: string) => parseInt(numString, 10);

const CalendarTable = ({
    calendar,
    selectedMonth,
    selectedYear,
    focusable = true,
    disableDates,
    isSetDate = () => {},
    onSelectDate = () => {},
    onButtonKeys = () => {},
}: CalendarTableProps) => {
    const checkDisabled = ({day, selectedMonth: month, selectedYear: year}: SelectedDateType) => {
        if (disableDates !== null) {
            const {past, future} = disableDates || ({} as DisableDateTypes);

            const currentDate = new Date(year, month + 1, toInt(displayDate(day)!));

            // disable past dates
            if (past) {
                const pastDate = new Date(
                    parseInt(past.year, 10),
                    parseInt(past.month, 10),
                    parseInt(past.day, 10),
                    10
                );

                if (currentDate < pastDate) {
                    return true;
                }
            }

            // disable future dates
            if (future) {
                const futureDate = new Date(
                    parseInt(future.year, 10),
                    parseInt(future.month, 10),
                    parseInt(future.day, 10),
                    10
                );

                if (currentDate > futureDate) {
                    return true;
                }
            }
        }

        return false;
    };

    return (
        <table className="cmds-datepicker__calendar-table" role="presentation">
            <thead>
                <tr>
                    {daysList.map((dayItem, index) => (
                        <th key={index} className="cmds-datepicker__weekday">
                            {dayItem.slice(0, 1)}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {calendar.map((row: any, index) => (
                    <tr key={index}>
                        {row.map(({day, siblingMonth}: {day: number; siblingMonth: number}, rIndex: number) =>
                            siblingMonth ? (
                                <td key={rIndex} />
                            ) : (
                                <td key={rIndex}>
                                    <button
                                        disabled={checkDisabled({day, selectedMonth, selectedYear})}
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
                                            'cmds-datepicker__day--btn'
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
