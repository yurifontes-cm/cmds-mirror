import React from 'react';

import {storiesOf} from '@storybook/react';

import {Radio} from '../src/index.js';
import '../../../storybook/common.scss';

storiesOf('Radio', module)
    .add('default', () => (
        <Radio
            id="choice"
            label="Video Killed the Radio Star 📼"
        />
    ))
    .add('group', () => (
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
    ))
    .add('group with pre-selected option', () => (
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
    ))
    .add('with error message', () => (
        <Radio
            errorMessage="Sorry, but that is not a valid move in Chess"
            isInvalid={true}
            label="Make a move"
        />
    ));
