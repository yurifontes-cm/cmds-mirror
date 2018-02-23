import React from 'react';
import {InputSelect} from '../src/InputSelect';
import '../src/InputSelect.scss';

const InputSelectDisplay = () => (
    <div style={{padding: '2rem'}}>
        <InputSelect defaultValue=""
            label="Hello, is it me you're looking for?"
        >
            <option>minutes</option>
            <option selected={true}
                value="hours"
            >
                hours
            </option>
            <option>days</option>
            <option>months</option>
        </InputSelect>
    </div>
);

export {InputSelectDisplay};
