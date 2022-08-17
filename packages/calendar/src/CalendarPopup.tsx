import React, {useState, useEffect} from 'react';
import {Calendar} from './Calendar';

interface CalendarPopupProps {
    onOpen?: () => void;
    onClose?: () => void;
}

const CalendarPopup = () => {

    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        // whenever it changes call one of the callbacks
    }, [isActive]);

    return (
        <div>
            <button
                onClick={() => {
                setIsActive(!isActive);
            }}>trigger</button>

            {isActive
            ? <React.Fragment>
                <Calendar />
            </React.Fragment>
            : null}
        </div>
    )
};

export {CalendarPopup};