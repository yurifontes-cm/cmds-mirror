import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';
import 'cm-polyfill';

import {Button} from '@cmds/button';
import {Modal} from '../src/index.js';

import './stories.scss';
import '../../../storybook/common.scss';

class ModalContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleActive = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    scrollToTop = () => {
        window.scroll(0, 0);
    };

    secondaryAction = () => {
        alert('You clicked secondary action');
    };

    render() {
        const {children: render} = this.props;

        const actions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.toggleActive},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        const extendedActions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.toggleActive, isDisabled: true},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        return render({
            actions,
            extendedActions,
            isActive: this.state.isActive,
            scrollToTop: this.scrollToTop,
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
                        heading="Are you sure you want to skip?"
                        toggleActive={toggleActive}
                        width="665">
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
));

storiesOf('Modal', module).add('Extended buttons', () => (
    <ModalContainer>
        {({extendedActions, isActive, toggleActive}) => (
            <div>
                <Button onClick={toggleActive}>Open modal dialog</Button>
                {isActive && (
                    <Modal actions={extendedActions}
                        heading="Are you sure you want to skip?"
                        toggleActive={toggleActive}
                        width="665">
                        <p>Completing these extended actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
));

storiesOf('Modal', module).add('Footer text', () => (
    <ModalContainer>
        {({actions, isActive, toggleActive}) => (
            <div>
                <Button onClick={toggleActive}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        toggleActive={toggleActive}
                        width="665"
                    >
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
));

storiesOf('Modal', module).add('No close button', () => (
    <ModalContainer>
        {({actions, isActive, toggleActive}) => (
            <div>
                <Button onClick={toggleActive}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        closeButton={false}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        toggleActive={toggleActive}
                        width="665"
                    >
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
));

storiesOf('Modal', module).add('Absolute pos for overlay', () => (
    <ModalContainer>
        {({actions, isActive, scrollToTop, toggleActive}) => (
            <div>
                <div>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                </div>
                <Button onClick={toggleActive}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        onOpen={scrollToTop}
                        position="absolute"
                        toggleActive={toggleActive}
                        width="665"
                    >
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
                <div>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium possimus, quisquam
                        explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a consequuntur asperiores quam?
                    </p>
                </div>
            </div>
        )}
    </ModalContainer>
));
