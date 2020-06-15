import React, {Component} from 'react';
import {Calendar} from '@cmds/calendar';

const CalendarPreview = () => (
    <React.Fragment>
        <Calendar
            id="bob"
            date={{
                month: 5,
                year: 2020,
            }}
            onSelectDate={() => {}}
        />
    </React.Fragment>
);

export {CalendarPreview};
