import React, {SetStateAction, useState} from 'react';

function useLocalStorage<T>(
    key: string,
    initialValue: T
): [T, React.Dispatch<SetStateAction<T>>] {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);

            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.log(error);
            return initialValue;
        }
    });

    const setValue = (value: SetStateAction<T>) => {
        try {
            setStoredValue((previousStoredValue) => {
                const valueToStore = value instanceof Function ? value(previousStoredValue) : value;

                window.localStorage.setItem(key, JSON.stringify(valueToStore));
                return valueToStore;
            });
        } catch (error) {
            console.log(error);
        }
    };

    return [storedValue, setValue];
}

export {useLocalStorage};