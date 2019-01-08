import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Button } from '@cmds/button';
import { Confetti } from '../src/index.js';
import '@cm-utils/polyfills';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

class ConfettiContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false
        };
    }

    toggleActive = () => {
        this.setState((state, props) => ({ isActive: !state.isActive }));
    };

    render() {
        const { children: render } = this.props;

        return render({
            isActive: this.state.isActive,
            toggleActive: this.toggleActive
        });
    }
}

const examples = [
    {
        name: 'Default',
        component: () => (
            <ConfettiContainer>
                {({ isActive, toggleActive }) => (
                    <div>
                        <Button onClick={toggleActive}>Trigger</Button>
                        {isActive && <Confetti delay="2000" />}
                    </div>
                )}
            </ConfettiContainer>
        )
    }
];

export { Preview };
