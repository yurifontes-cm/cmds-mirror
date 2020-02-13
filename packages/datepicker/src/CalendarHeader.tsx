import React from 'react';

const CalendarHeader = ({monthTitle}: {monthTitle: string}) => {
    return <div className="c-datepicker__monthtitle">{monthTitle}</div>;
};

export {CalendarHeader};
