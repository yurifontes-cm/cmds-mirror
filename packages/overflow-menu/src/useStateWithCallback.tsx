import React, {useState} from 'react';

type CallbackFunction = (prevValue: any, newValue: any) => void;

const useStateWithCallback = (initialValue: any) => {
    const [value, setValue] = useState(initialValue);

    const setValueAndCallback = (newValue: any, callback: CallbackFunction) => {
        setValue((prevValue: any) => {
            if (callback) {
                callback(prevValue, newValue);
            }
            return newValue;
        });
    };

    return [value, setValueAndCallback];
};

export {useStateWithCallback};
