import React from 'react';
import {Select} from '../../select/src';

const ErrorSelect = () => (
    <div className="example">
        <Select errorMessage="this is really invalid"
            isInvalid={true}>
            <option>wat</option>
            <option>hokay</option>
        </Select>
    </div>
);

export {ErrorSelect};
