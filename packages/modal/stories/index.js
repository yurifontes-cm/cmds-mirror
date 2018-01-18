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
        const {isActive} = this.state;
        const {children: render} = this.props;

        return render({
            isActive,
            toggleActive: this.toggleActive,
        });
    }
}

storiesOf('Modal', module).add('Default', () => (
    <ModalContainer>
        {({isActive, toggleActive}) => (
            <div>
                <Button onClick={toggleActive}>Open modal dialog</Button>
                <Modal appearance="link" heading="This is heading" isActive={isActive} toggleActive={toggleActive}>
                    This is modal
                </Modal>
            </div>
        )}
    </ModalContainer>
));
