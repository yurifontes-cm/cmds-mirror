import React from 'react';
import {ArrowRightIcon} from '@cmds/icon';

const CalendarNav = ({onPrevious, onNext}: {onPrevious: () => void; onNext: () => void}) => {
    return (
        <div className="cmds-datepicker__nav-wrapper">
            <button className="cmds-datepicker__nav cmds-datepicker__nav-prev" onClick={onPrevious} type="button">
                <ArrowRightIcon size="16" />
            </button>
            <button className="cmds-datepicker__nav cmds-datepicker__nav-next" onClick={onNext} type="button">
                <ArrowRightIcon size="16" />
            </button>
        </div>
    );
};

export {CalendarNav};
