import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import '@cm-utils/polyfills';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Toggle } from '../src/toggle';

const isChecked = true;

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleState = () => {
        console.log('toggle state fired');
        this.setState(currentState => {
            const {isActive} = currentState;

            return {
                isActive: !isActive,
            };
        });
    };

    handleClick = event => {
        event.preventDefault();
        setTimeout(this.toggleState, 5000);
    };

    render() {
        const {children: render} = this.props;
        const {isActive} = this.state;

        return render({
            isActive,
            handleClick: this.handleClick,
        });
    }
}

const toggle = () => (
    <form>
        <Toggle
            id="toggle1"
            inputName="journey-switch"
            onChange={() => {
                console.log('woo');
            }}
            title="Journey"
        />
    </form>
);

const toggleDelay = () => (
    <form>
        <StateContainer>
            {({handleClick, isActive}) => (
                <Toggle
                    checked={isActive}
                    id="toggle2"
                    inputName="journey-switch"
                    onChange={() => {}}
                    onClick={handleClick}
                    title="Journey"
                />
            )}
        </StateContainer>
        This will fire five seconds after clicking
    </form>
);

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Toggle',
        component: toggle
    },
    {
        name: 'Toggle with delay',
        component: toggleDelay
    }
];

export { Preview };
