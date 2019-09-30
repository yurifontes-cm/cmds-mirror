import React from 'react';
import {ArrowRightIcon} from '@cmds/icon';

const CalendarNav = ({onPrevious, onNext}) => {
    return (
        <div>
            <button className="c-datepicker__nav-prev" onClick={onPrevious} type="button">
                <ArrowRightIcon />
            </button>
            <button onClick={onNext} type="button">
                <ArrowRightIcon />
            </button>
        </div>
    );
};

export {CalendarNav};
