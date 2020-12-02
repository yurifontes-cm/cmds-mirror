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

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Caution (default)',
                id: 'caution',
                default: true,
            },
            {
                name: 'Success',
                id: 'success',
            },
            {
                name: 'Error',
                id: 'error',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'Attributes',
        type: 'options',
        values: [
            {
                name: 'Heading',
                id: 'hasHeading',
            },
            {
                name: 'Dismissible',
                id: 'isDismissible'
            }
        ],
    },
    {
        name: 'Composition',
        id: 'composition',
        type: 'union',
        values: [
            {
                name: 'Single',
                id: 'single',
            },
            {
                name: 'Multiple (Toaster)',
                id: 'multiple',
            },
        ],
    },
];

const headingText = (appearance: string) => {
    let headingTxt = '';

    switch (appearance) {
        case 'caution':
            headingTxt = 'Journey off';
            break;
        case 'success':
            headingTxt = 'Add subscribers';
            break;
        case 'error':
            headingTxt = 'Cannot duplicate campaign';
            break;
        default:
            break;
    }

    return headingTxt;
};


const appearanceContent = {
    caution: {
         children: `<p>No new subscribers will enter the journey.</p>
    <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>`,
    },
    success: {
        children: `<p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>`,
    },
    error: {
        children: `<p>Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a></p>`,
    },
}

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'caution',
        hasHeading: false,
        composition: 'single',
        isDismissible: false,
    }
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <React.Fragment>
            {exampleState.composition === 'single' ? (
                                <Toast
                                    {...{
                                        onClose: exampleState.isDismissible ? () => {
                                            console.log('close it!');
                                        } : undefined,
                                        appearance: exampleState.appearance,
                                        heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                    }}
                                    id="toast-example">
                                    {exampleState.appearance === 'caution' && (
                                        <React.Fragment>
                                            <p>No new subscribers will enter the journey.</p>
                                            <p>
                                                Existing subscribers will continue to move through the journey steps but no
                                                emails will be sent.
                                            </p>
                                        </React.Fragment>
                                    )}
                                    {exampleState.appearance === 'success' && (
                                        <React.Fragment>
                                            <p>
                                                Make it easy for <a href="#">people to join your list</a> from your site,
                                                Facebook, or your iPad.
                                            </p>
                                        </React.Fragment>
                                    )}
                                    {exampleState.appearance === 'error' && (
                                        <React.Fragment>
                                            <p>
                                                Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                                            </p>
                                        </React.Fragment>
                                    )}
                                </Toast>
                            ) : (
                                <Toaster position="bottom-left">
                                    {exampleState.appearance === 'caution' && (
                                        <React.Fragment>
                                            <Toast
                                                appearance="caution"
                                                id="toast-example-caution-1"
                                            >
                                                Copying ‘21 places to visit in 2021’
                                            </Toast>
                                            <Toast
                                                appearance="caution"
                                                id="toast-example-caution-2"
                                                {...{
                                                    heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                                }}
                                            >
                                                <p>No new subscribers will enter the journey.</p>
                                                <p>
                                                    Existing subscribers will continue to move through the journey steps but no
                                                    emails will be sent.
                                                </p>
                                            </Toast>
                                        </React.Fragment>
                                    )}
                                    {exampleState.appearance === 'success' && (
                                        <React.Fragment>
                                            <Toast
                                                appearance="success"
                                                id="toast-example-success-1"
                                            >
                                                <p>
                                                    Successfully deleted 3 campaigns and moved to <a href="#">Deleted</a>
                                                </p>
                                            </Toast>
                                            <Toast
                                                appearance="success"
                                                id="toast-example-success-2"
                                                {...{
                                                    heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                                }}
                                            >
                                                <p>
                                                    Make it easy for <a href="#">people to join your list</a> from your site,
                                                    Facebook, or your iPad.
                                                </p>
                                            </Toast>
                                        </React.Fragment>
                                    )}
                                    {exampleState.appearance === 'error' && (
                                        <React.Fragment>
                                            <Toast
                                                appearance="error"
                                                id="toast-example-error-1"
                                                {...{
                                                    heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                                }}
                                            >
                                                <p>
                                                    Can’t duplicate ‘Thanks for signing up!’ right now. <a href="#">Refresh</a>
                                                </p>
                                            </Toast>
                                            <Toast
                                                appearance="error"
                                                id="toast-example-error-2"
                                                {...{
                                                    heading: exampleState.hasHeading && headingText(exampleState.appearance),
                                                }}
                                            >
                                                <p>
                                                    Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                                                </p>
                                            </Toast>
                                        </React.Fragment>
                                    )}
                                </Toaster>
                            )
                        }
        </React.Fragment>
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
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
