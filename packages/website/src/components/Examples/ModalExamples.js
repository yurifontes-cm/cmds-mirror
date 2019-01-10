import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import {Modal} from '@cmds/modal';
import {CodeBlockExample} from '~components/CodeBlock';

class ModalExamples extends PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
            active: {
                standardModal: false,
                extendedModal: false,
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
                },
            };
        });
    };

    render() {
        const {active} = this.state;

        const {standardModal, extendedModal} = active;

        const actions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        const extendedActions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose, isDisabled: true},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        return (
            <React.Fragment>
                <CodeBlockExample
                    codeString={`<Button onClick={this.onClose}>Open modal dialog</Button>
{this.state.isActive && (
    <Modal actions={[
            {appearance: 'primary', text: 'I am disabled', onClick: this.onClose},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ]}
        heading="Are you sure you want to skip?"
        onClose={this.onClose}
        width="665"
    >
        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
    </Modal>
)}`}
                    id="modal-default"
                    title="Default"
                >
                    <Button onClick={this.openModal('standardModal')}>Open modal dialog</Button>
                    {standardModal && (
                        <Modal actions={actions}
                            heading="Are you sure you want to skip?"
                            onClose={this.onClose}
                            width="665">
                            <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                        </Modal>
                    )}
                </CodeBlockExample>

                <CodeBlockExample
                    codeString={`<Button onClick={this.onClose}>Open modal dialog</Button>
{this.state.isActive && (
    <Modal actions={extendedActions}
        heading="Are you sure you want to skip?"
        onClose={this.onClose}
        width="665"
    >
        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
    </Modal>
)}`}
                    id="modal-extended"
                    title="Extended"
                >
                    <Button onClick={this.openModal('extendedModal')}>Open modal dialog</Button>
                    {extendedModal && (
                        <Modal actions={extendedActions}
                            heading="Are you sure you want to skip?"
                            onClose={this.onClose}
                            width="665">
                            <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                        </Modal>
                    )}
                </CodeBlockExample>
            </React.Fragment>
        );
    }
}

export {ModalExamples};
