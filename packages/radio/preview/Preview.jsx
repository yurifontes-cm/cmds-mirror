import React, {Component} from 'react';
import {ReactPreviewApp} from '@cm-utils/react-preview-app';
import '@cm-utils/react-preview-app/dist/component.css';
import './Preview.scss';

import {examples} from './PreviewExamples';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

export {Preview};
