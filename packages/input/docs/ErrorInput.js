import React from 'react';
import {Input} from '../../input/src';

const ErrorInput = () => (
    <div>
        <Input errorMessage="Uh oh! Spaghettio"
            isInvalid={true}
            label="Standard with error"
        />
    </div>
);

export {ErrorInput};
