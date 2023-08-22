import React, {Component} from 'react';
import {PreviewApp} from '@solar/react-preview-app';
import './Preview.css';


import '@cm-utils/polyfills';

import {examples} from './PreviewExamples';

class Preview extends Component {
    render() {
        return <PreviewApp examples={examples} />;
    }
}

export {Preview};
