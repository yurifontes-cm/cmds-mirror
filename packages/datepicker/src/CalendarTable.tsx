import React from 'react';

const daysList = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const CalendarTable = ({selectedMonth, selectedYear, onSelectDate, rowArray}) => {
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
                                        disabled={siblingMonth}
                                        className="c-datepicker__day--btn"
                                        onClick={onSelectDate({
                                            day,
                                            month: selectedMonth,
                                            year: selectedYear,
                                        })}>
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
