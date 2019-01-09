import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '@cm-utils/polyfills';

import { Radio } from '../src/index.js';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => (<Radio id="choice"
label="Video Killed the Radio Star 📼" />)
    },
    {
        name: 'Group',
        component: () => (
            <form>
                <Radio id="songs_1"
label="Island in the Sun 🌴"
name="songs" />
                <Radio id="songs_2"
label="Video Killed the Radio Star 📼"
name="songs" />
                <Radio id="songs_3"
label="Lightning Crashes 🌩"
name="songs" />
                <Radio id="songs_4"
label="The Ballad of John and Yoko 🎶"
name="songs" />
            </form>
        )
    },
    {
        name: 'Group with preselected option',
        component: () => (
            <form>
                <Radio id="songs_1"
label="Island in the Sun 🌴"
name="songs-pre-selected" />
                <Radio defaultChecked={true}
id="songs_2"
label="Video Killed the Radio Star 📼"
name="songs-pre-selected" />
                <Radio id="songs_3"
label="Lightning Crashes 🌩"
name="songs-pre-selected" />
                <Radio id="songs_4"
label="The Ballad of John and Yoko 🎶"
name="songs-pre-selected" />
            </form>
        )
    }
];

export { Preview };
