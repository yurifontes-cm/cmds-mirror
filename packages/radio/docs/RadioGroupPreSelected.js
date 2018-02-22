import React from 'react';
import {Radio} from '../../radio/src';

import '../src/Radio.scss';

const RadioGroupPreSelected = () => (
    <React.Fragment>
        <form>
            <Radio
                id="songs_1"
                label="Island in the Sun 🌴"
                name="songs-pre-selected"
            />
            <Radio
                defaultChecked={true}
                id="songs_2"
                label="Video Killed the Radio Star 📼"
                name="songs-pre-selected"
            />
            <Radio
                id="songs_3"
                label="Lightning Crashes 🌩"
                name="songs-pre-selected"
            />
            <Radio
                id="songs_4"
                label="The Ballad of John and Yoko 🎶"
                name="songs-pre-selected"
            />
        </form>
    </React.Fragment>
);

export {RadioGroupPreSelected};
