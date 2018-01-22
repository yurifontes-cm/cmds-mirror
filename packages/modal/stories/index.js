import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';
import 'cm-polyfill';

import {Button} from '../../button/src/Button';
import {Modal} from '../src/index.js';

class ModalContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };

        this.toggleActive = this.toggleActive.bind(this);
    }

    toggleActive() {
        this.setState((state, props) => ({isActive: !state.isActive}));
    }

    render() {
        const {children: render} = this.props;

        const actions = [
            {appearance: 'primary', text: 'Close', onClick: this.toggleActive},
            {appearance: 'link', text: 'Secondary Action', onClick: this.secondaryAction},
        ];

        return render({
            actions,
            isActive: this.state.isActive,
            toggleActive: this.toggleActive,
        });
    }
}

storiesOf('Modal', module).add('Default', () => (
    <ModalContainer>
        {({actions, isActive, toggleActive}) => (
            <div>
                <Button onClick={toggleActive}>Open modal dialog</Button>
                {isActive && (
                    <Modal actions={actions}
                        heading="This is heading"
                        height="300"
                        toggleActive={toggleActive}
                        width="400"
                    >
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                        <p>This is modal</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
));
