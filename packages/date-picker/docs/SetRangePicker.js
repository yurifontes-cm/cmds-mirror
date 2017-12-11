import React from 'react';
import {RangeDatePicker} from '../src/index';

const SetRangePicker = () => (
    <div>
        <RangeDatePicker displayFormat="DD MM YY"
            isOutsideRange={() => false}
            onClose={() => {}}
        />
    </div>
);

export {SetRangePicker};
