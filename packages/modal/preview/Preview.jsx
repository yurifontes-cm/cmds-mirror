import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import '@cm-utils/polyfills';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';

import { Button } from '@cmds/button';
import { Modal } from '../src/index.js';
import { Input } from '@cmds/input';

class ModalContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false
        };
    }

    onClose = () => {
        this.setState((state, props) => ({ isActive: !state.isActive }));
    };

    scrollToTop = () => {
        window.scroll(0, 0);
    };

    secondaryAction = () => {
        alert('You clicked secondary action');
    };

    render() {
        const { children: render } = this.props;

        const actions = [
            { appearance: 'primary', text: 'Take me back', onClick: this.onClose },
            { appearance: 'link', text: 'skip', onClick: this.secondaryAction }
        ];

        const extendedActions = [
            { appearance: 'primary', text: 'Take me back', onClick: this.onClose, isDisabled: true },
            { appearance: 'link', text: 'skip', onClick: this.secondaryAction }
        ];

        return render({
            actions,
            extendedActions,
            isActive: this.state.isActive,
            scrollToTop: this.scrollToTop,
            onClose: this.onClose
        });
    }
}

const defaultComponent = () => (
    <ModalContainer>
        {({ actions, isActive, onClose }) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal actions={actions}
heading="Are you sure you want to skip?"
onClose={onClose}
width="665">
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const focusInput = () => (
    <ModalContainer>
        {({ actions, isActive, onClose }) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal actions={actions}
heading="Are you sure you want to skip?"
onClose={onClose}
width="665">
                        <Input id="input-focus"
isFocused={true}
label="Nickname"
required={true} />
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const extendedButtons = () => (
    <ModalContainer>
        {({ extendedActions, isActive, onClose }) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal actions={extendedActions}
heading="Are you sure you want to skip?"
onClose={onClose}
width="665">
                        <p>
                            Completing these extended actions will help you to get a good start, and get the most out of Campaign Monitor.
                        </p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const footerText = () => (
    <ModalContainer>
        {({ actions, isActive, onClose }) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width="665">
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const noClose = () => (<ModalContainer>
        {({ actions, isActive, onClose }) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        closeButton={false}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width="665">
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>)
const scrollable = () => (<ModalContainer>
        {({ actions, isActive, scrollToTop, onClose }) => (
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
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        onOpen={scrollToTop}
                        onClose={onClose}
                        width="665">
                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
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
    </ModalContainer>)

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: defaultComponent
    },
    {
        name: 'Input focus',
        component: focusInput
    },
    {
        name: 'Extended buttons',
        component: extendedButtons
    },
    {
        name: 'Footer text',
        component: footerText,
    },
    {
        name: 'No close button',
        component: noClose,
    },
    {
        name: 'Scrollable',
        component: scrollable
    }
];

export { Preview };
