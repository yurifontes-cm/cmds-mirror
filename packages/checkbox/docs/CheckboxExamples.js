import React from 'react';
import {Checkbox} from '../../checkbox/src';

import '../src/Checkbox.scss';

const CheckboxExamples = () => (
    <div>
        <Checkbox
            id="book-copy"
            label="Please send me a copy of the book"
        />
        <Checkbox
            disabled={true}
            id="disabled"
            label="Disabled checkbox"
        />
        <Checkbox
            checked={true}
            id="checked"
            label="Pre-checked checkbox"
        />
        <Checkbox
            checked={true}
            disabled={true}
            id="checked"
            label="Bring me tacos"
        />
    </div>
);

export {CheckboxExamples};
