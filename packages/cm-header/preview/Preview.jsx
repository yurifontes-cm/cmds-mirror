import React, {Component} from 'react';
import {ReactPreviewApp} from '@cm-utils/react-preview-app';
import '@cm-utils/polyfills';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '@cmds/css-global/dist/cmds.css';


import {examples} from './PreviewExamples';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

export {Preview};
