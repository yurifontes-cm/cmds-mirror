import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import {Modal} from '@cmds/modal';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

class ModalExamples extends PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
            active: {
                standardModal: false,
                extendedModal: false,
                takeoverModal: false,
            },
        };
    }

    openModal = key => () => {
        this.setState(currentState => {

            const {active} = currentState;

            return {
                active: {
                    ...active,
                    [key]: true,
                },
            };
        });
    };

    onClose = () => {
        this.setState(() => {
            return {
                active: {
                    standardModal: false,
                    extendedModal: false,
                    takeOverModal: false,
                },
            };
        });
    };

    render() {
        const {active} = this.state;

        const {standardModal, extendedModal, takeoverModal} = active;

        const actions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose},
        ];

        const extendedActions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose, isDisabled: true},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        const takeoverActions = [{appearance: 'primary', text: 'Take me back', onClick: this.onClose}];

        return (
            <React.Fragment>
                <Spacing childrenSize="large">
                    <p>
                        Click the buttons to view the Modal component. The actions inside the Modal can be adjusted as
                        necessary.
                    </p>
                    <div className="cmds-grid">
                        <div className="cmds-grid-2">
                            <Spacing childrenSize="small">
                                <div>
                                    <Button onClick={this.openModal('standardModal')}>Open modal dialog</Button>
                                    {standardModal && (
                                        <Modal
                                            id="standard"
                                            actions={actions}
                                            heading="Are you sure you want to skip?"
                                            onClose={this.onClose}
                                            width="666">
                                            <p>
                                                Completing these actions will help you to get a good start, and get the
                                                most out of Campaign Monitor.
                                            </p>
                                        </Modal>
                                    )}
                                </div>
                                <p className="doc-small-text">Default</p>
                            </Spacing>
                        </div>
                        <div className="cmds-grid-2">
                            <Spacing childrenSize="small">
                                <div>
                                    <Button onClick={this.openModal('extendedModal')}>Open modal dialog</Button>
                                    {extendedModal && (
                                        <Modal
                                            id="extended"
                                            actions={extendedActions}
                                            heading="Are you sure you want to skip?"
                                            onClose={this.onClose}
                                            width="666">
                                            <p>
                                                Completing these actions will help you to get a good start, and get the
                                                most out of Campaign Monitor.
                                            </p>
                                        </Modal>
                                    )}
                                </div>
                                <p className="doc-small-text">Extended actions</p>
                            </Spacing>
                        </div>
                        <div className="cmds-grid-2">
                            <Spacing childrenSize="small">
                                <div>
                                    <Button onClick={this.openModal('takeoverModal')}>Open modal dialog</Button>
                                    {takeoverModal && (
                                        <Modal
                                            appearance="takeover"
                                            id="takeover"
                                            actions={extendedActions}
                                            heading="Are you sure you want to skip?"
                                            onClose={this.onClose}
                                            width="666">
                                            <p>
                                                Completing these actions will help you to get a good start, and get the
                                                most out of Campaign Monitor.
                                            </p>
                                        </Modal>
                                    )}
                                </div>
                                <p className="doc-small-text">Takeover</p>
                            </Spacing>
                        </div>
                    </div>
                    <CodeBlock>
                        {`<Button onClick={this.onClose}>Open modal dialog</Button>
{this.state.isActive && (
    <Modal
        id="standard"
        actions={[
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose},
        ]}
        heading="Are you sure you want to skip?"
        onClose={this.onClose}
        width="665"
    >
        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
    </Modal>
)}

<Button onClick={this.onClose}>Open modal dialog</Button>
{this.state.isActive && (
    <Modal
        id="extended"
        actions={[
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose, isDisabled: true},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ]}
        heading="Are you sure you want to skip?"
        onClose={this.onClose}
        width="665"
    >
        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
    </Modal>
)}`}
                    </CodeBlock>
                </Spacing>
            </React.Fragment>
        );
    }
}

export {ModalExamples};
