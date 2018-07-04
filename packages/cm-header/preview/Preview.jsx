import React, {Component} from 'react';
import {ReactPreviewApp} from '@cm-utils/react-preview-app';
import '@cm-utils/react-preview-app/dist/component.css';
import '@cmds/css-global/dist/cmds.css';
import {CmHeader} from '../src';
import '../src/CmHeader.scss';

class Base extends Component {

    handleClick = () => {
        fetch('/header/900647BE60FD78D9')
            .then(res => res.json())
            .then(res => {
                console.log('res', res);
            });
    }

    render() {
        return (
            <div>
                <CmHeader email="chrisw@campaignmonitor.com" />

                <button onClick={this.handleClick}>Request data</button>
            </div>
        );
    }
}

const examples = [
    {
        name: 'Base',
        component: Base,
    },
];

class Preview extends Component {

    render() {

        return (
            <ReactPreviewApp examples={examples} />
        );
    }
}

export {Preview};
