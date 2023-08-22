import React, {Component} from 'react';
import {PreviewApp} from '@solar/react-preview-app';
import 'es7-object-polyfill';
import './Preview.css';


import {examples} from './PreviewExamples';

class Preview extends Component {
    render() {
        return <PreviewApp examples={examples} />;
    }
}

export {Preview};
