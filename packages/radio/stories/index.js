import React from 'react';

import {storiesOf} from '@storybook/react';

import {Radio} from '../src/index.js';
import '../../../storybook/common.scss';

storiesOf('Radio', module)
    .add('default', () => (
        <Radio
            id="choice"
            label="Video killed the radio star"
        />
    ))
    .add('more than one', () => (
        <form>
            <Radio
                id="songs_1"
                label="Island in the Sun"
                name="songs"
            />
            <Radio
                id="songs_2"
                label="Video killed the radio star"
                name="songs"
            />
            <Radio
                id="songs_3"
                label="Lightning Crashes"
                name="songs"
            />
            <Radio
                id="songs_4"
                label="The Ballad of John and Yoko"
                name="songs"
            />
        </form>
    ))
    .add('with error message', () => (
        <Radio errorMessage="Sorry, but that is not a valid move in Chess"
            label="Make a move"
        />
    ));
