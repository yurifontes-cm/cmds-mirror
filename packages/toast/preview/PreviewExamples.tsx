import React, {Component, useState} from 'react';
import {Toast, Toaster} from '../src';
import {Button} from '@cmds/button';
import {Modal} from '@cmds/modal';

interface ModalProps {
    children: (args: RenderModalProps) => JSX.Element;
}

interface RenderModalProps {
    actions: object[];
    isActive: boolean;
    onClose: () => void;
}

type ModalState = {
    isActive: boolean;
};

class ModalContainer extends Component<ModalProps, ModalState> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: false,
        };
    }

    onClose = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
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

        return render({
            actions,
            isActive: this.state.isActive,
            onClose: this.onClose,
        });
    }
}

const examples = [
    {
        name: 'Default',
        category: 'Toast types',
        component: () => (
            <Toast
                heading="Journey off"
                id="default"
                onClose={() => {
                    console.log('Toast closed');
                }}>
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        ),
    },
    {
        name: 'Success',
        category: 'Toast types',
        component: () => (
            <Toast
                heading="Sign up forms"
                id="sign-up"
                appearance="success"
                onClose={() => {
                    console.log('Toast closed');
                }}>
                <p>
                    Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.
                </p>
            </Toast>
        ),
    },
    {
        name: 'Error with no heading',
        category: 'Toast types',
        component: () => (
            <Toast
                id="duplicate-template"
                appearance="error"
                onClose={() => {
                    console.log('Toast closed');
                }}>
                <p>
                    Can’t duplicate ‘Welcome template’ right now. <a href="#">Refresh</a>
                </p>
            </Toast>
        ),
    },
    {
        name: 'Duplicate error, default',
        category: 'Toaster',
        component: () => (
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    zIndex: '1',
                    backgroundColor: 'rgba(236, 236, 237, 0.8)',
                }}>
                <Toaster>
                    <Toast
                        id="duplicate-welcome"
                        appearance="error"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>
                            Can’t duplicate ‘Welcome template’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                    <Toast
                        id="duplicate-you-give-love-a-bad-name"
                        appearance="error"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>
                            Can’t duplicate ‘You Give Love A Bad Name’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                    <Toast
                        id="duplicate-covered-in-chrome"
                        appearance="error"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>
                            Can’t duplicate ‘Covered in Chrome’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                </Toaster>
            </div>
        ),
    },
    {
        name: 'Miscellaneous, bottom right',
        category: 'Toaster',
        component: () => (
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    zIndex: '1',
                    backgroundColor: 'rgba(236, 236, 237, 0.8)',
                }}>
                <Toaster position="bottom-right">
                    <Toast id="duplicate-hungry-ghost" appearance="caution">
                        <p>Duplicating ‘Hungry Ghost – Violent Soho’</p>
                    </Toast>
                    <Toast
                        id="duplicate-the-curse"
                        appearance="error"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>
                            Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                    <Toast id="duplicate-fever" appearance="caution">
                        <p>Duplicating ‘Fever – Bullet For My Valentine’</p>
                    </Toast>
                    <Toast
                        id="duplicate-nightmare"
                        appearance="success"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>Successfully duplicated ‘Nightmare – Avenged Sevenfold’.</p>
                    </Toast>
                    <Toast
                        id="duplicate-waking-the-fallen"
                        appearance="success"
                        onClose={() => {
                            console.log('Toast closed');
                        }}>
                        <p>Successfully duplicated ‘Waking the Fallen – Avenged Sevenfold’.</p>
                    </Toast>
                </Toaster>
            </div>
        ),
    },
    {
        name: 'Top right',
        category: 'Toaster',
        component: () => (
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    zIndex: '1',
                    backgroundColor: 'rgba(236, 236, 237, 0.8)',
                }}>
                <Toaster position="top-right">
                    <Toast id="duplicate-hungry-ghost" appearance="caution">
                        <p>Duplicating ‘Hungry Ghost – Violent Soho’</p>
                    </Toast>
                    <Toast id="duplicate-the-curse" appearance="error">
                        <p>
                            Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                    <Toast id="duplicate-fever" appearance="caution">
                        <p>Duplicating ‘Fever – Bullet For My Valentine’</p>
                    </Toast>
                    <Toast id="duplicate-nightmare" appearance="success">
                        <p>Successfully duplicated ‘Nightmare – Avenged Sevenfold’.</p>
                    </Toast>
                    <Toast id="duplicate-waking-the-fallen" appearance="success">
                        <p>Successfully duplicated ‘Waking the Fallen – Avenged Sevenfold’.</p>
                    </Toast>
                </Toaster>
            </div>
        ),
    },
    {
        name: 'Top left',
        category: 'Toaster',
        component: () => (
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    zIndex: '1',
                    backgroundColor: 'rgba(236, 236, 237, 0.8)',
                }}>
                <Toaster position="top-left">
                    <Toast id="duplicate-hungry-ghost" appearance="caution">
                        <p>Duplicating ‘Hungry Ghost – Violent Soho’</p>
                    </Toast>
                    <Toast id="duplicate-the-curse" appearance="error">
                        <p>
                            Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                    <Toast id="duplicate-fever" appearance="caution">
                        <p>Duplicating ‘Fever – Bullet For My Valentine’</p>
                    </Toast>
                    <Toast id="duplicate-nightmare" appearance="success">
                        <p>Successfully duplicated ‘Nightmare – Avenged Sevenfold’.</p>
                    </Toast>
                    <Toast id="duplicate-waking-the-fallen" appearance="success">
                        <p>Successfully duplicated ‘Waking the Fallen – Avenged Sevenfold’.</p>
                    </Toast>
                </Toaster>
            </div>
        ),
    },
    {
        name: 'Example with modal',
        category: 'Toaster',
        component: () => (
            <React.Fragment>
                <ModalContainer>
                    {({actions, isActive, onClose}) => (
                        <div>
                            <Button id="modal" onClick={onClose}>
                                Open modal dialog
                            </Button>
                            {isActive && (
                                <Modal
                                    id="standard"
                                    actions={[{appearance: 'primary', text: 'Take me back', onClick: onClose}]}
                                    heading="Are you sure you want to skip?"
                                    onClose={onClose}
                                    width="665">
                                    <p>
                                        Completing these actions will help you to get a good start, and get the most out
                                        of Campaign Monitor.
                                    </p>
                                </Modal>
                            )}
                        </div>
                    )}
                </ModalContainer>
                <Toaster position="bottom-right">
                    <Toast id="duplicate-hungry-ghost" appearance="caution">
                        <p>Duplicating ‘Hungry Ghost – Violent Soho’</p>
                    </Toast>
                    <Toast id="duplicate-the-curse" appearance="error">
                        <p>
                            Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                        </p>
                    </Toast>
                    <Toast id="duplicate-fever" appearance="caution">
                        <p>Duplicating ‘Fever – Bullet For My Valentine’</p>
                    </Toast>
                    <Toast id="duplicate-nightmare" appearance="success">
                        <p>Successfully duplicated ‘Nightmare – Avenged Sevenfold’.</p>
                    </Toast>
                    <Toast id="duplicate-waking-the-fallen" appearance="success">
                        <p>Successfully duplicated ‘Waking the Fallen – Avenged Sevenfold’.</p>
                    </Toast>
                </Toaster>
            </React.Fragment>
        ),
    },
    {
        name: 'Add toast top right',
        category: 'Add Toast test',
        component: () => {
            const [bread, createToast] = useState([
                {
                    id: 'duplicate-hungry-ghost',
                    text: 'Duplicating ‘Hungry Ghost – Violent Soho',
                    appearance: 'caution',
                },
                {
                    id: 'duplicate-waking-the-fallen',
                    text: 'Successfully duplicated ‘Waking the Fallen – Avenged Sevenfold’.',
                    appearance: 'success',
                },
            ]);

            const addBread = () => {
                createToast([
                    {
                        id: 'aw-yes',
                        text: 'You made toast! Aw yeeesss',
                        appearance: 'success',
                    },
                    ...bread,
                ]);
            };

            return (
                <div
                    style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        zIndex: '1',
                        backgroundColor: 'rgba(236, 236, 237, 0.8)',
                    }}>
                    <Button id="add-toast" appearance="secondary" onClick={addBread}>
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                            <span role="img">🍞</span>
                            <span>Add bread</span>
                        </div>
                    </Button>
                    <Toaster position="top-right">
                        {bread.map((toast: any) => (
                            <Toast id={toast.id} appearance={toast.appearance}>
                                <p>{toast.text}</p>
                            </Toast>
                        ))}
                    </Toaster>
                </div>
            );
        },
    },
];

export {examples};
