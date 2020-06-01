import React, {Component, useState, useEffect} from 'react';
import {Button} from '@cmds/button';
import {Banner} from '@cmds/banner';
import {Modal} from '../src';
import {Input} from '@cmds/input';
import {Textarea} from '@cmds/textarea';
import {Tooltip} from '@cmds/tooltip';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';
import {ModalDemo} from '../src';

type State = {
    isActive: boolean;
};

interface RenderProps {
    actions: object[];
    extendedActions: object[];
    isActive: boolean;
    scrollToTop: () => void;
    onClose: () => void;
}

interface Props {
    children: (args: RenderProps) => JSX.Element;
}

class ModalContainer extends React.PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: false,
        };
    }

    onClose = () => {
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
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        const extendedActions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose, isDisabled: true},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        return render({
            actions,
            extendedActions,
            isActive: this.state.isActive,
            scrollToTop: this.scrollToTop,
            onClose: this.onClose,
        });
    }
}

const appearanceTakeover = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button id="a" onClick={onClose}>
                    Open modal dialog
                </Button>
                {isActive && (
                    <Modal
                        appearance="takeover"
                        id="takeover"
                        actions={actions}
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width={666}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const defaultComponent = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button id="a" onClick={onClose}>
                    Open modal dialog
                </Button>
                {isActive && (
                    <Modal
                        id="default"
                        actions={actions}
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width={665}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const focusInput = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        id="focus"
                        actions={actions}
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width={665}>
                        <Input id="input-focus" isFocused={true} label="Nickname" required={true} />
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const extendedButtons = () => (
    <ModalContainer>
        {({extendedActions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        id="extended"
                        actions={extendedActions}
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width={665}>
                        <p>
                            Completing these extended actions will help you to get a good start, and get the most out of
                            Campaign Monitor.
                        </p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const noActions = () => (
    <ModalContainer>
        {({isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal id="focus" heading="Options unavailable" onClose={onClose} width={665}>
                        <p>The options you were looking for are unavailable.</p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const focusLockTest = () => (
    <div>
        <button>Hi I can take focus</button>
        <ModalContainer>
            {({actions, isActive, onClose}) => (
                <div>
                    <Button id="a" onClick={onClose}>
                        Open modal dialog
                    </Button>
                    {isActive && (
                        <Modal
                            id="focuslocker"
                            actions={actions}
                            heading="Are you sure you want to skip?"
                            onClose={onClose}
                            width={666}>
                            <p>
                                Completing these actions will help you to get a good start, and get the most out of
                                Campaign Monitor.
                            </p>
                        </Modal>
                    )}
                </div>
            )}
        </ModalContainer>
    </div>
);

const footerText = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        id="footer"
                        actions={actions}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width={665}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const noClose = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        id="no-close"
                        actions={actions}
                        closeButton={false}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width={665}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);
const scrollable = () => (
    <ModalContainer>
        {({actions, isActive, scrollToTop, onClose}) => (
            <div>
                <div>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                </div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        id="scrollable"
                        actions={actions}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        onOpen={scrollToTop}
                        onClose={onClose}
                        width={665}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et
                            laudantium possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora!
                            Quia hic a consequuntur asperiores quam?
                        </p>
                    </Modal>
                )}
                <div>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                </div>
            </div>
        )}
    </ModalContainer>
);

const contentScrollsNaturally = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        id="scrollable-content"
                        closeButton={false}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width={665}
                        height={200}
                    >
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <Button>A button that shouldn’t create a scrollbar when it’s active!</Button>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const scrollableBodyContent = () => (
    <ModalContainer>
        {({actions, isActive, scrollToTop, onClose}) => (
            <div>
                <div>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                </div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        id="scrollablebodyconent"
                        actions={actions}
                        footerText="Note: this is footer text."
                        heading="Are you sure you want to skip?"
                        isHtmlBodyScrollable={true}
                        onOpen={scrollToTop}
                        onClose={onClose}
                        width={665}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                    </Modal>
                )}
                <div>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                    <p>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est, sint fugit. Illum et laudantium
                        possimus, quisquam explicabo totam magnam ullam praesentium animi esse tempora! Quia hic a
                        consequuntur asperiores quam?
                    </p>
                </div>
            </div>
        )}
    </ModalContainer>
);

const overflowingContent = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        id="scrollable-content"
                        closeButton={false}
                        heading="Are you sure you want to skip?"
                        onClose={onClose}
                        width={665}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <Tooltip id="finish" isActive={true} cssControlled={false} position="bottom-center">
                            <Button onClick={onClose}>Finish setup</Button>
                            <div>Click this button to finish setup!</div>
                        </Tooltip>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const appearanceStructured = () => (
    <React.Fragment>
        <Spacing bottom="large">
            <Banner>
                This modal has a header and footer, but the content is skeleton and have no padding or layout styles.
            </Banner>
        </Spacing>
        <ModalContainer>
            {({actions, isActive, onClose}) => (
                <div>
                    <Button onClick={onClose}>you gotta sloooow down</Button>
                    {isActive && (
                        <Modal
                            appearance="structured"
                            actions={actions}
                            id="structured-modal"
                            heading="slow down!"
                            onClose={onClose}
                            width={666}
                            autoFocusLock={false}
                        >
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                        </Modal>
                    )}
                </div>
            )}
        </ModalContainer>
    </React.Fragment>
);

const appearanceStructuredResponsiveContentHeightOff = () => (
    <React.Fragment>
        <Spacing bottom="large">
            <Banner>
                This modal has a header and footer, but the content is skeleton and have no padding or layout styles.
            </Banner>
        </Spacing>
        <ModalContainer>
            {({actions, isActive, onClose}) => (
                <div>
                    <Button onClick={onClose}>you gotta sloooow down</Button>
                    {isActive && (
                        <Modal
                            isResponsiveContentHeight={false}
                            appearance="structured"
                            actions={actions}
                            id="structured-modal"
                            heading="slow down!"
                            onClose={onClose}
                            width={666}
                            autoFocusLock={false}
                        >
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                        </Modal>
                    )}
                </div>
            )}
        </ModalContainer>
    </React.Fragment>
);

const appearanceStructuredResponsiveContentHeightOffInternalScroll = () => (
    <React.Fragment>
        <Spacing bottom="large">
            <Banner>
                This modal has a header and footer, but the content is skeleton and have no padding or layout styles.
            </Banner>
        </Spacing>
        <ModalContainer>
            {({actions, isActive, onClose}) => (
                <div>
                    <Button onClick={onClose}>you gotta sloooow down</Button>
                    {isActive && (
                        <Modal
                            isResponsiveContentHeight={false}
                            appearance="structured"
                            actions={actions}
                            id="structured-modal"
                            heading="slow down!"
                            onClose={onClose}
                            width={666}
                            autoFocusLock={false}
                        >
                            <div style={{overflowY: 'auto', height: '400px'}}>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                            </div>
                        </Modal>
                    )}
                </div>
            )}
        </ModalContainer>
    </React.Fragment>
);

const appearanceStructuredWithoutHeading = () => (
    <React.Fragment>
        <Spacing bottom="large">
            <Banner>
                This modal has no header. It has a footer, but the content is skeleton and have no padding or layout styles.
            </Banner>
        </Spacing>
        <ModalContainer>
            {({actions, isActive, onClose}) => (
                <div>
                    <Button onClick={onClose}>hey, you gotta slow down&nbsp;<span role="img">🚘</span></Button>
                    {isActive && (
                        <Modal
                            appearance="structured"
                            actions={actions}
                            id="structured-modal"
                            onClose={onClose}
                            width={666}
                            autoFocusLock={false}
                        >
                            <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                            <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                            <p>You got me runnin’</p>
                            <h3 className="cmds-title">run run</h3>
                            <p>you got me searchin’, hold on</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>sweet talkin’ lover</p>
                            <h3 className="cmds-title">hold on</h3>
                            <p>it’s so sad if that’s the way it’s over</p>
                        </Modal>
                    )}
                </div>
            )}
        </ModalContainer>
    </React.Fragment>
);

const appearanceStructuredCustom = () => (
    <React.Fragment>
        <Spacing bottom="large">
            <Banner>
                This modal has a header and footer. The content has custom styles (padding on the top and sides of the content area) and the width is a custom <code>820</code>.
            </Banner>
        </Spacing>
        <ModalContainer>
            {({actions, isActive, onClose}) => (
                <div>
                    <Button appearance="secondary" onClick={onClose}><span role="img">👸🏻</span>&nbsp;you gotta sloooow down</Button>
                    {isActive && (
                        <Modal
                            appearance="structured"
                            actions={actions}
                            heading="🛑 slow down!"
                            id="structured-modal"
                            onClose={onClose}
                            width={820}
                            autoFocusLock={false}
                        >
                            <div style={{
                                padding: '1.5rem 3rem',
                            }}>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                            </div>
                        </Modal>
                    )}
                </div>
            )}
        </ModalContainer>
    </React.Fragment>
);

const appearanceStructuredBasic = () => (
    <React.Fragment>
        <Spacing bottom="large">
            <Banner>
                This modal has no header or footer. The content has custom styles (a max height, min height, <code>overflow-y: auto</code> and padding on the sides).
            </Banner>
        </Spacing>
        <ModalContainer>
            {({isActive, onClose}) => (
                <div>
                    <Button appearance="secondary" onClick={onClose}><span role="img">👸🏻</span>&nbsp;you gotta sloooow down</Button>
                    {isActive && (
                        <Modal
                            appearance="structured"
                            id="structured-modal"
                            onClose={onClose}
                            width={666}
                            autoFocusLock={false}
                        >
                            <div style={{
                                maxHeight: '600px',
                                minHeight: '300px',
                                overflowY: 'auto',
                                padding: '0 3rem',
                            }}>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                                <h2 className="cmds-title--x-large">Sweet talkin’ woman, slow down!</h2>
                                <h3 className="cmds-title">This content lets you do whatever the f*** you want 💃🏻</h3>
                                <p>You got me runnin’</p>
                                <h3 className="cmds-title">run run</h3>
                                <p>you got me searchin’, hold on</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>sweet talkin’ lover</p>
                                <h3 className="cmds-title">hold on</h3>
                                <p>it’s so sad if that’s the way it’s over</p>
                            </div>
                        </Modal>
                    )}
                </div>
            )}
        </ModalContainer>
    </React.Fragment>
);

const largeScrollableContent = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        id="large-scrollable-content"
                        heading="Add a sending domain"
                        onClose={onClose}
                        scrollableContent={true}
                        size="large"
                        closeButton={false}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <Button>A button that shouldn’t create a scrollbar when it’s active!</Button>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const largeScrollableContentCentered = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        id="large-scrollable-content"
                        heading="Add a sending domain"
                        onClose={onClose}
                        scrollableContent={true}
                        size="large"
                        closeButton={false}
                        isContentCenter={true}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const largeScrollableContentNoHeading = () => (
    <ModalContainer>
        {({actions, isActive, onClose}) => (
            <div>
                <Button onClick={onClose}>Open modal dialog</Button>
                {isActive && (
                    <Modal
                        actions={actions}
                        id="large-scrollable-content"
                        onClose={onClose}
                        size="large"
                        closeButton={false}
                        scrollableContent={true}>
                        <p>String</p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                        <Button>A button that shouldn’t create a scrollbar when it’s active!</Button>
                    </Modal>
                )}
            </div>
        )}
    </ModalContainer>
);

const AutoFocusOff = () => {
    const [isModalActive, setModalActive] = useState(false);

    return (
        <div>
            <Button
                id="wat"
                onClick={() => {
                    setModalActive(!isModalActive);
                }}>
                Launch
            </Button>
            {isModalActive ? (
                <Modal
                    scrollableContent={false}
                    autoFocusLock={false}
                    id="focus"
                    heading="Options unavailable"
                    onClose={() => {
                        setModalActive(!isModalActive);
                    }}
                    width={665}>
                    <p>The options you were looking for are unavailable.</p>
                </Modal>
            ) : null}
        </div>
    );
};

const ModalDemoExample = () => {
    return <ModalDemo>Contents</ModalDemo>;
};

const ModalCodeblockExample = () => {
    const [isModalActive, setModalActive] = useState(false);

    return (
        <div>
            <Button
                id="wat"
                onClick={() => {
                    setModalActive(!isModalActive);
                }}>
                Share
            </Button>
            {isModalActive && (
                <Modal
                    id="share-test-results"
                    heading="Share these test results"
                    onClose={() => {
                        setModalActive(!isModalActive)
                    }}
                    width={600}
                >
                    <Spacing below="base">
                        <p>Use this address to share these results with anyone. They'll only see these test results, and won't have any access to your account.</p>
                    </Spacing>
                    <Codeblock isButtonVisible={true} language="none">
                    {`https://g1.deploycreatesend.com/screens/r/53EA7DB738BE17FA`}
                    </Codeblock>
                </Modal>
            )}
        </div>
    );
}

const ModalEscapeExclusion = () => {
    const [isModalActive, setModalActive] = useState(false);

    return (
        <div>
            <Button
                id="wat"
                onClick={() => {
                    setModalActive(!isModalActive);
                }}>
                Try to escape
            </Button>
            {isModalActive && (
                <Modal
                    id="share-test-results"
                    heading="You cannot Escape from this Modal when any input is focused."
                    onClose={() => {
                        setModalActive(!isModalActive)
                    }}
                    onCloseExclusions={['input', 'textarea']}
                    width={600}
                >
                    <Spacing below="base">
                        <h2 className="cmds-title">Just try. <span role="img">😜</span></h2>
                        <p>Use this address to share these results with anyone. They'll only see these test results, and won't have any access to your account.</p>
                    </Spacing>
                    <Spacing between="base">
                        <Button id="random-button">Some random button</Button>
                        <Input label="Your name" />
                        <Textarea label="Why are you here?" />
                        <Codeblock isButtonVisible={true} language="none">
                        {`https://g1.deploycreatesend.com/screens/r/53EA7DB738BE17FA`}
                        </Codeblock>
                    </Spacing>
                </Modal>
            )}
        </div>
    );
}

const ModalDismissOutsideExample = () => {
    const [isModalActive, setModalActive] = useState(false);

    return (
        <div>
            <Button
                id="wat"
                onClick={() => {
                    setModalActive(!isModalActive);
                }}>
                Open me
            </Button>
            {isModalActive && (
                <Modal
                    isDismissibleOutside={true}
                    id="open-modal"
                    heading="It looks like you just opened a modal."
                    onClose={() => {
                        setModalActive(!isModalActive)
                    }}
                    width={600}
                    // autoFocusLock={false}
                >
                    <Spacing outsideSize="base">
                        <h2 className="cmds-title"><span role="img">☝️</span> Click outside the Modal to dismiss it.</h2>
                        <p>CMDS serves to facilitate product teams in building UI, by providing installable packages for individual components, guidelines for copy, and standards for color, typography, and other aspects of design. Every component is built to HTML/CSS and JavaScript crew standards.</p>
                        <p>Copy the random code below! (I mean, it’s just a test.)</p>
                    </Spacing>
                    <Codeblock language="none">
                    {`https://cmds.campmon.com/#/modal/examples`}
                    </Codeblock>
                </Modal>
            )}
        </div>
    );
}

const examples = [
    {
        name: 'Default',
        component: defaultComponent,
    },
    {
        name: 'Modal contents',
        component: ModalDemoExample,
    },
    {
        name: 'Input focus',
        component: focusInput,
        category: 'Focus variants',
    },
    {
        name: 'Extended buttons',
        component: extendedButtons,
    },
    {
        name: 'Footer text',
        component: footerText,
    },
    {
        name: 'No actions',
        component: noActions,
    },
    {
        name: 'No close button',
        component: noClose,
    },
    {
        name: 'Default',
        component: scrollable,
        category: 'Scrolling variants',
    },
    {
        name: 'Lots of content scrolls naturally',
        component: contentScrollsNaturally,
        category: 'Scrolling variants',
    },
    {
        name: 'Scrollable body content',
        component: scrollableBodyContent,
        category: 'Scrolling variants',
    },
    {
        name: 'Overflowing content',
        component: overflowingContent,
    },
    {
        name: 'Takeover',
        component: appearanceTakeover,
        category: 'Appearance',
    },
    {
        name: 'Structured',
        component: appearanceStructured,
        category: 'Appearance',
    },
    {
        name: 'Structured – max height off',
        component: appearanceStructuredResponsiveContentHeightOff,
        category: 'Appearance',
    },
    {
        name: 'Structured – max height off with internal scrollable area',
        component: appearanceStructuredResponsiveContentHeightOffInternalScroll,
        category: 'Appearance',
    },
    {
        name: 'Structured without heading',
        component: appearanceStructuredWithoutHeading,
        category: 'Appearance',
    },
    {
        name: 'Structured custom',
        component: appearanceStructuredCustom,
        category: 'Appearance',
    },
    {
        name: 'Structured, content only',
        component: appearanceStructuredBasic,
        category: 'Appearance',
    },
    {
        name: 'Large scrollable content',
        component: largeScrollableContent,
        category: 'Scrolling variants',
    },
    {
        name: 'Large scrollable content with no heading',
        component: largeScrollableContentNoHeading,
        category: 'Scrolling variants',
    },
    {
        name: 'Large scrollable content centered',
        component: largeScrollableContentCentered,
        category: 'Scrolling variants',
    },
    {
        name: 'Focus lock test',
        component: focusLockTest,
        category: 'Focus variants',
    },
    {
        name: 'Focus lock autoFocus off',
        component: AutoFocusOff,
        category: 'Focus variants',
    },
    {
        name: 'Codeblock with Copy button',
        component: ModalCodeblockExample,
        category: 'Focus variants',
    },
    {
        name: 'Default',
        component: ModalDismissOutsideExample,
        category: 'Dismiss outside'
    },
    {
        name: 'Exclude input and textarea',
        component: ModalEscapeExclusion,
        category: 'onClose Exclusion'
    },
];

export {examples};
