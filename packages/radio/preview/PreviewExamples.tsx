import React, {Component} from 'react';

import {Radio} from '../src';

const examples = [
    {
        name: 'Default',
        component: () => <Radio name="choice" id="choice" label="Video Killed the Radio Star 📼" />
    },
    {
        name: 'Group',
        component: () => (
            <form>
                <Radio id="songs_1" label="Island in the Sun 🌴" name="songs" />
                <Radio id="songs_2" label="Video Killed the Radio Star 📼" name="songs" />
                <Radio id="songs_3" label="Lightning Crashes 🌩" name="songs" />
                <Radio id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs" />
            </form>
        )
    },
    {
        name: 'Group with preselected option',
        component: () => (
            <form>
                <Radio id="songs_1" label="Island in the Sun 🌴" name="songs-pre-selected" />
                <Radio defaultChecked={true} id="songs_2" label="Video Killed the Radio Star 📼" name="songs-pre-selected" />
                <Radio id="songs_3" label="Lightning Crashes 🌩" name="songs-pre-selected" />
                <Radio id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs-pre-selected" />
            </form>
        )
    }
];

export {examples};
