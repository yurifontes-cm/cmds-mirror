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
        ];

        const extendedActions = [
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose, isDisabled: true},
            {appearance: 'link', text: 'skip', onClick: this.secondaryAction},
        ];

        return (
            <React.Fragment>
                <Spacing type="children" size="large">
                    <p>Click the buttons to view the Modal component. The actions inside the Modal can be adjusted as necessary.</p>
                    <div className="cmds-grid">
                        <div className="cmds-grid-3">
                        <Spacing type="children" size="small">
                            <div>
                                <Button onClick={this.openModal('standardModal')}>Open modal dialog</Button>
                                {standardModal && (
                                    <Modal actions={actions}
                                        heading="Are you sure you want to skip?"
                                        onClose={this.onClose}
                                        width="665">
                                        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                                    </Modal>
                                )}
                                <p className="doc-small-text">Default</p>
                            </div>
                        </Spacing>
                        </div>
                        <div className="cmds-grid-3">
                            <Spacing type="children" size="small">
                                <div>
                                    <Button onClick={this.openModal('extendedModal')}>Open modal dialog</Button>
                                    {extendedModal && (
                                        <Modal actions={extendedActions}
                                            heading="Are you sure you want to skip?"
                                            onClose={this.onClose}
                                            width="665">
                                            <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
                                        </Modal>
                                    )}
                                </div>
                                <p className="doc-small-text">Extended actions</p>
                            </Spacing>
                        </div>
                    </div>
                    <CodeBlock>
{`<Button onClick={this.onClose}>Open modal dialog</Button>
{this.state.isActive && (
    <Modal actions={[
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
    <Modal actions={[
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
