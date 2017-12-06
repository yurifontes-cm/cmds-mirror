import React from 'react';
import {Radio} from '../../radio/src';

import '../src/Radio.scss';

const RadioExamples = () => (
    <div>
        <h2>Default</h2>
        <Radio
            id="book-copy"
            label="Please send me a copy of the book"
        />
    </div>
);

export {RadioExamples};
