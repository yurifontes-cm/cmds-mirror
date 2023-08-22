import React, {Component} from 'react';
import {PreviewApp} from '@solar/react-preview-app';
import './Preview.css';


const MyWorkingComponent = () => <div>This definitely works</div>;

const examples = [
    {
        name: 'It might work',
        component: MyWorkingComponent,
    },
];


class Preview extends Component {
    render() {
        return <PreviewApp examples={examples} />;
    }
}


export {Preview};
