import React, {useState, useEffect} from 'react';
import {Calendar} from './Calendar';
import {CalendarProps} from './Calendar';

type CalendarPopupProps = CalendarProps & {
    onOpen?: () => void;
    onClose?: () => void;
}

const CalendarPopup = ({onOpen, onClose,...restCalendarProps}: CalendarPopupProps) => {

    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        // whenever it changes call one of the callbacks
    }, [isActive]);

    return (
        <div className="cmds-calendar-popup">
            <button
                onClick={() => {
                setIsActive(!isActive);
            }}>trigger</button>

            {isActive
            ? <div className="cmds-calendar-popup__content">
                <Calendar {...restCalendarProps} />
            </div>
            : null}
        </div>
    )
};

export {CalendarPopup};