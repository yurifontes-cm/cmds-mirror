import React from 'react';
import classNames from 'classnames';

const daysList = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const getLastDayIndex = (dayArray, what) => {
    //const foundLastDayIndex = dayArray.findIndex((item, index) => (item.day === 1 ? index - 1 : false));
    const foundLastDayIndex = dayArray.findIndex((item, index) => item.day === 1);

    // console.log(what, dayArray);
    // console.log(what, foundLastDayIndex);

    const lastDayIndex = foundLastDayIndex === -1 ? dayArray.length - 1 : foundLastDayIndex - 1;

    // console.log('====last day - ' + what, dayArray[lastDayIndex].day);

    return dayArray[lastDayIndex].day;
};

const CalendarTable = ({
    selectedMonth,
    selectedYear,
    onSelectDate,
    onButtonKeys,
    rowArray,
    isSelectedDate,
    prevCalendarTable = [],
    focusable = true,
}) => {
    const [lastLine] = rowArray.slice(-1);
    const [lastLinePrevCal] = prevCalendarTable.slice(-1);

    const lastDay = getLastDayIndex(lastLine, 'lastday');
    const lastDayPrevCal = lastLinePrevCal == null || getLastDayIndex(lastLinePrevCal, 'lastdayprevcal');

    // console.log('lastLinePrevCal', lastLinePrevCal);

    return (
        <table className="calendar__table" role="presentation">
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
                {rowArray.map((row) => (
                    <tr>
                        {row.map(({day, siblingMonth}) =>
                            siblingMonth ? (
                                <td />
                            ) : (
                                <td key={day} className="c-datepicker__day">
                                    <button
                                        tabIndex={!focusable ? '-1' : 0}
                                        disabled={siblingMonth}
                                        className={classNames(
                                            {
                                                'is-selected': isSelectedDate({
                                                    day,
                                                    month: selectedMonth,
                                                    year: selectedYear,
                                                }),
                                                'is-selected2': isSelectedDate({
                                                    day,
                                                    month: selectedMonth,
                                                    year: selectedYear,
                                                }),
                                            },
                                            'c-datepicker__day--btn'
                                        )}
                                        onClick={onSelectDate({
                                            day,
                                            month: selectedMonth,
                                            year: selectedYear,
                                        })}
                                        onKeyDown={onButtonKeys(
                                            {
                                                day,
                                                month: selectedMonth,
                                                year: selectedYear,
                                            },
                                            lastDay,
                                            lastDayPrevCal
                                        )}>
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
