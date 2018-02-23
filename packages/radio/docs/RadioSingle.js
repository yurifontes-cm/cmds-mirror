import React from 'react';
import {Radio} from '../../radio/src';

import '../src/Radio.scss';

const RadioSingle = () => (
    <React.Fragment>
        <Radio
            id="buffalo"
            label="Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo 🐃"
        />
    </React.Fragment>
);

export {RadioSingle};
