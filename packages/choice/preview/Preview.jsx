import React, {Component} from 'react';
import {PreviewApp} from '@solar/react-preview-app';

import './Preview.scss';

import {examples} from './PreviewExamples';

class Preview extends Component {
    render() {
        return <PreviewApp examples={examples} />;
    }
}

export {Preview};
