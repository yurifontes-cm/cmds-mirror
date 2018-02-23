import React from 'react';
import {InputSelect} from '../src/InputSelect';
import '../src/InputSelect.scss';

const InputSelectError = () => (
    <div style={{padding: '2rem'}}>
        <InputSelect errorMessage="Uh oh! Spaghettio"
            id="test"
            isInvalid={true}
            label="Standard with error"
        >
            <option>is this</option>
            <option>real life</option>
            <option>is this just</option>
            <option>fantasy</option>
            <option>caught in a landslide</option>
        </InputSelect>
    </div>
);

export {InputSelectError};
