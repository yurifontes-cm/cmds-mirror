import React, {useState, PureComponent} from 'react';
import classNames from 'classnames';
import {InteractiveExample} from '../Content/InteractiveExample';

import {Modal} from '@cmds/modal';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Steps} from '@cmds/steps';

interface ComponentProps {
    [key: string]: any;
}

const ModalExamplePreview = ({componentProps}: ComponentProps) => {
    const [isActive, setActive] = useState(true);
    const {appearance, hasExtendedActions, hasCloseButton, size} = componentProps;

    const onCloseFunction = () => {
        setActive(!isActive);
    };

    // eslint-disable-next-line max-len
    const closeSVGPath =
        // eslint-disable-next-line max-len
        'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

    const modalStyle = {
        marginBottom: '3rem',
        marginTop: '3rem',
        width: '666px',
    };

    const takeoverStyle = {
        border: '0',
        marginBottom: '3rem',
        marginTop: '3rem',
        padding: 'initial',
        width: '666px',
    };

    return (
        <React.Fragment>
            {isActive ? (
                <div
                    className={classNames({
                        [`cmds-modal--size-${size}`]: size && true,
                    })}>
                    <div
                        aria-label="Are you sure you want to skip?"
                        aria-modal="true"
                        className="cmds-modal__inner is-active"
                        role="dialog"
                        style={appearance == 'modal' ? modalStyle : takeoverStyle}>
                        {hasCloseButton && (
                            <button className="cmds-modal__close" onClick={onCloseFunction}>
                                <svg focusable="false" height="24" role="presentation" viewBox="0 0 24 24" width="24">
                                    <path d={closeSVGPath} fill="currentColor" />
                                </svg>
                            </button>
                        )}
                        <header className="cmds-modal__header">
                            <h1 className="cmds-modal__heading">Are you sure you want to skip?</h1>
                        </header>
                        <div className="cmds-modal__content" style={{overflowY: 'auto'}}>
                            <p>
                                Completing these actions will help you to get a good start, and get the most out of
                                Campaign Monitor.
                            </p>
                            {size === 'large' && (
                                <React.Fragment>
                                    <Spacing between="base">
                                        <Spacing top="base">
                                            A modal is a secondary window with information that catches the attention of
                                            the user and temporarily covers the content of the page, but is still within
                                            the context of the task.
                                        </Spacing>
                                        <div>
                                            The Modal can be built with different sizes and anatomy to best fit the
                                            amount of content you have. It should never completely cover the screen it
                                            belongs to.
                                        </div>
                                        <Spacing below="medium">
                                            The Modal must be triggered by user interaction, but should never be
                                            triggered from another modal – a modal should never appear inside of another
                                            modal.
                                        </Spacing>
                                    </Spacing>
                                    <Steps step={1} status="completed" title="Your domain">
                                        <div>@ripcurl.com.au</div>
                                    </Steps>
                                    <Steps step={2} status="active" title="DNS settings">
                                        <p>
                                            You (or someone else) will need access to your domain's DNS host to complete
                                            this.
                                        </p>
                                    </Steps>
                                    <Steps step={3} status="inactive" title="Confirmation" />
                                </React.Fragment>
                            )}
                        </div>
                        <footer className="cmds-modal__footer">
                            <span className="cmds-modal__action">
                                <Button
                                    appearance="primary"
                                    disabled={hasExtendedActions}
                                    id="modal-example-button"
                                    onClick={() => console.log('supply your own function')}>
                                    Take me back
                                </Button>
                            </span>
                            {hasExtendedActions && (
                                <span className="cmds-modal__action">
                                    <Button
                                        appearance="link-secondary"
                                        id="modal-example-button-skip"
                                        onClick={() => console.log('supply your own function')}>
                                        skip
                                    </Button>
                                </span>
                            )}
                        </footer>
                    </div>
                </div>
            ) : (
                <Button
                    appearance="secondary"
                    size="small"
                    onClick={() => {
                        setActive(!isActive);
                    }}>
                    Reset example
                </Button>
            )}
        </React.Fragment>
    );
};

const ModalExamples = () => (
    <InteractiveExample
        id="box"
        defaultProps={{
            appearance: 'modal',
            size: 'base',
            onClose: false,
        }}
        attributesData={{
            Appearance: [
                {
                    type: 'choice',
                    propName: 'appearance',
                    value: 'modal',
                    displayName: 'Modal (default)',
                },
                {
                    type: 'choice',
                    propName: 'appearance',
                    value: 'takeover',
                    displayName: 'Takeover',
                },
            ],
            Size: [
                {
                    type: 'choice',
                    propName: 'size',
                    value: 'base',
                    displayName: 'Base (default)',
                },
                {
                    type: 'choice',
                    propName: 'size',
                    value: 'large',
                    displayName: 'Large',
                },
            ],
            Attributes: [
                {
                    type: 'boolean',
                    propName: 'hasExtendedActions',
                    value: false,
                    displayName: 'Extended actions',
                },
                {
                    type: 'boolean',
                    propName: 'hasCloseButton',
                    value: false,
                    displayName: 'Dismissible',
                },
            ],
        }}
        component={(componentProps) => <ModalExamplePreview {...componentProps} />}
        code={`<Button onClick={this.onClose}>Open modal dialog</Button>
{this.state.isActive && (
    <Modal
        id="standard"
        actions={[
            {appearance: 'primary', text: 'Take me back', onClick: this.onClose},
        ]}
        heading="Are you sure you want to skip?"
        onClose={this.onClose}
        width="666"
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
        width="666"
    >
        <p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>
    </Modal>
)}`}
    />
);

export {ModalExamples};
