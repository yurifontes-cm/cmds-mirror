import React from 'react';
import {ArrowRightIcon} from '@cmds/icon';

const CalendarHeader = ({currentMonthTitle}) => {
    return <div className="c-datepicker__monthtitle">{currentMonthTitle}</div>;
};

export {CalendarHeader};
