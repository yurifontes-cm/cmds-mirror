import React from 'react';
import {Radio} from '../../radio/src';

import '../src/Radio.scss';

const RadioGroup = () => (
    <React.Fragment>
        <form>
            <Radio
                id="songs_1"
                label="Island in the Sun 🌴"
                name="songs"
            />
            <Radio
                id="songs_2"
                label="Video Killed the Radio Star 📼"
                name="songs"
            />
            <Radio
                id="songs_3"
                label="Lightning Crashes 🌩"
                name="songs"
            />
            <Radio
                id="songs_4"
                label="The Ballad of John and Yoko 🎶"
                name="songs"
            />
        </form>
    </React.Fragment>
);

export {RadioGroup};
