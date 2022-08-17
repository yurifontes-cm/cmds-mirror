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
                }}
                style={{
                    backgroundColor: 'rgba(66,140,244,.25)',
                    borderRadius: '.1875rem',
                    color: '#434d5d',
                    padding: 'calc(.5rem - 1px)',
                }}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    style={{
                        display: 'block',
                        width: '20px',
                        height: '20px',
                    }}
                    viewBox="0 0 24 24">
                    <defs />
                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
            </button>

            {isActive
            ? <div className="cmds-calendar-popup__content">
                <Calendar {...restCalendarProps} />
            </div>
            : null}
        </div>
    )
};

export {CalendarPopup};