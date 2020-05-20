import React, {useState, PureComponent} from 'react';
import classNames from 'classnames';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {CloseButton} from '@cmds/close-button';
import {Modal} from '@cmds/modal';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Steps} from '@cmds/steps';

enum ModalAppearanceKeys {
    modal = 'modal',
    takeover = 'takeover',
    structured = 'structured',
}

interface ComponentProps {
    [key: string]: any;
}

const ModalExamplePreview = ({componentProps}: ComponentProps) => {
    const [isActive, setActive] = useState(true);
    const {appearance, hasActions, hasCloseButton, isDismissibleOutside, size} = componentProps;

    const exampleModalOuter = document.querySelector<HTMLDivElement>('.doc-example-config .doc-component-preview');
    const exampleModalInner = document.querySelector<HTMLDivElement>('.doc-example-config .cmds-modal__inner');

    const onCloseFunction = () => {
        setActive(!isActive);
    };

    if (exampleModalOuter && exampleModalInner && isDismissibleOutside) {
        exampleModalOuter.addEventListener('mousedown', () => {
            onCloseFunction();
        });

        exampleModalInner.addEventListener('mousedown', (event: MouseEvent) => {
            event.stopPropagation();
        });
    }

    // eslint-disable-next-line max-len
    const closeSVGPath =
        // eslint-disable-next-line max-len
        'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

    const modalStyle = (size: string) => {
        let setModalStyle = {};

        switch (size) {
            case 'large':
                setModalStyle = {
                    marginBottom: '3rem',
                    marginTop: '3rem'
                }
                break;
            case 'custom':
                setModalStyle = {
                    marginBottom: '3rem',
                    marginTop: '3rem',
                    width: '820px'
                }
                break;
            case 'base':
                setModalStyle = {
                    marginBottom: '3rem',
                    marginTop: '3rem',
                    width: '666px'
                }
        }

        return setModalStyle;
    };

    const takeoverStyle = (size: string) => {
        const takeoverWidth = size === 'custom' ? '820' : '666';

        return {
            border: '0',
            marginBottom: '3rem',
            marginTop: '3rem',
            padding: 'initial',
            width: `${takeoverWidth}px`,
        }
    };

    const setAppearanceStyle = (appearance: string, size: string) => {
        let setAppearanceStyle = {};

        switch (appearance) {
            case 'takeover':
                setAppearanceStyle = takeoverStyle(size);
                break;
            default:
                setAppearanceStyle = modalStyle(size);
        }

        return setAppearanceStyle;
    };

    const isStructuredAppearance = appearance === 'structured';

    const structuredInnerPaddingStyle = isStructuredAppearance
        ? {
            padding: '0',
        }
        : undefined;

    const structuredHeaderStyle = isStructuredAppearance
        ? {
            borderBottom: '1px solid #e9ebef',
            paddingBottom: '24px',
            paddingTop: '24px',
        }
        : undefined;

    const structuredFooterStyle = isStructuredAppearance
        ? {
            borderTop: '1px solid #e9ebef',
            paddingBottom: '24px',
            paddingTop: '24px',
        }
        : undefined;

    const modalContentStyle = () => {
        if (isStructuredAppearance) {
            return {
                borderBottom: '0',
                flexGrow: '1',
                maxHeight: 'calc(66vh - 150px)',
                overflowY: 'auto',
                padding: '0'
            }
        }

        if (size === 'large') {
            return {
                overflowY: 'auto',
            }
        } else {
            return {
                overflowY: 'auto',
            }
        }
    }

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
                        style={setAppearanceStyle(appearance, size)}>
                        <div className="cmds-modal__inner-padding" style={structuredInnerPaddingStyle}>
                            <header className="cmds-modal__header" style={structuredHeaderStyle}>
                                <h1 className="cmds-modal__heading">
                                    {isStructuredAppearance ? 'A structured modal' : 'Are you sure you want to skip?'}
                                </h1>
                            </header>
                            <div className="cmds-modal__content" style={modalContentStyle()}>
                                {(size === 'large' && !isStructuredAppearance) ? (
                                    <React.Fragment>
                                        <Spacing between="base">
                                            <div>A modal is a secondary window with information that catches the
                                                attention of the user and temporarily covers the content of the page,
                                                but is still within the context of the task.</div>
                                            <div>The Modal can be built with different sizes and anatomy to best fit the
                                                amount of content you have. It should never completely cover the screen
                                                it belongs to.</div>
                                            <Spacing below="medium">
                                                The Modal must be triggered by user interaction, but should never be
                                                triggered from another modal – a modal should never appear inside of
                                                another modal.
                                            </Spacing>
                                        </Spacing>
                                        <Steps step={1} status="completed" title="Your domain">
                                            <div>@ripcurl.com.au</div>
                                        </Steps>
                                        <Steps step={2} status="active" title="DNS settings">
                                            <p>
                                                You (or someone else) will need access to your domain's DNS host to
                                                complete this.
                                            </p>
                                        </Steps>
                                        <Steps step={3} status="inactive" title="Confirmation" />
                                    </React.Fragment>
                                ) : isStructuredAppearance ? (
                                    <div style={{
                                        padding: '2rem 3rem',
                                    }}>
                                        <Spacing between="medium">
                                            <Spacing bottom="base">
                                                <h3 className="cmds-title">
                                                    A structured modal has a flexible content area
                                                </h3>
                                            </Spacing>
                                            <p>
                                                The structured modal has a structured footer. The header is
                                                optional.
                                            </p>
                                            <p>
                                                The content area is flexible and comes with no padding or layout
                                                styles. This example has its own styles for the{' '}
                                                <code>children</code> prop – including a maximum height, padding,
                                                and the ability to scroll. You should use your own class name; the
                                                inline styles are merely an example.
                                            </p>
                                            <Spacing bottom="base">
                                                <h3 className="cmds-title">Basic modal description</h3>
                                            </Spacing>
                                            <p>
                                                A modal is a secondary window with information that catches the
                                                attention of the user and temporarily covers the content of the
                                                page, but is still within the context of the task.
                                            </p>
                                            <Spacing bottom="base">
                                                <h3 className="cmds-title">Maximum height</h3>
                                            </Spacing>
                                            <p>
                                                The structured Modal has a maximum height value that is based on
                                                the height of the viewport, so that the modal’s total height does
                                                not exceed the height of the viewport, but the content remains
                                                scrollable. This supports the minimum viewport resolution of 1280
                                                by 720.
                                            </p>
                                            <Spacing bottom="base">
                                                <h3 className="cmds-title">Different configurations</h3>
                                            </Spacing>
                                            <p>
                                                The Modal can be built with different sizes and anatomy to best fit
                                                the amount of content you have. It should never completely cover the
                                                screen it belongs to.
                                            </p>
                                            <Spacing bottom="base">
                                                <h3 className="cmds-title">User interaction</h3>
                                            </Spacing>
                                            <p>
                                                The Modal must be triggered by user interaction, but should never be
                                                triggered from another modal – a modal should never appear inside of
                                                another modal.
                                            </p>
                                        </Spacing>
                                    </div>
                                ) : (
                                    <p>
                                        Completing these actions will help you to get a good start, and get the most out
                                        of Campaign Monitor.
                                    </p>
                                )}
                            </div>
                            {hasActions && (
                                <footer className="cmds-modal__footer" style={structuredFooterStyle}>
                                    <span className="cmds-modal__action">
                                        <Button
                                            appearance="primary"
                                            id="modal-example-button"
                                            onClick={() => console.log('supply your own function')}>
                                            Take me back
                                        </Button>
                                    </span>
                                    <span className="cmds-modal__action">
                                        <Button
                                            appearance="link-secondary"
                                            id="modal-example-button-skip"
                                            onClick={() => console.log('supply your own function')}>
                                            Cancel
                                        </Button>
                                    </span>
                                </footer>
                            )}
                            {hasCloseButton && (
                                <CloseButton
                                    className="cmds-modal__close"
                                    onClick={() => {}}
                                    size="large"
                                    spacing="even"
                                />
                            )}
                        </div>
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

interface ModalStateProps {
    hasCloseButton?: boolean;
    hasActions?: boolean;
}

const ModalExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {hasCloseButton, hasActions} = stateProps as ModalStateProps;

    const bridgingStateProps = {
        ...stateProps,
        onClose: hasCloseButton,
    };

    const codeSampleConfig = {
        componentName: `Modal`,
        children: `<p>Completing these actions will help you to get a good start, and get the most out of Campaign Monitor.</p>`,
        defaultProperties: `id="modal-example"`,
        wrapper: `const ModalWrapper = () => {
    const [isModalActive, setModalActive] = useState(false);

    // Trigger the modal in the return function and show the modal with isModalActive
    // For example, with a button
    // <Button onClick={() => setModalActive(!isModalActive)}>Open modal</Button>`,
        implicitProperties: {
            hasActions: false,
            onClose: false,
            size: 'custom',
        },
        conditionalProperties: {
            appearance: {
                modal: {
                    heading: 'Are you sure you want to skip?',
                },
                takeover: {
                    appearance: 'takeover',
                    heading: 'Are you sure you want to skip?',
                },
                structured: {
                    appearance: 'structured',
                    heading: 'A structured modal',
                    children: `<div style={{padding: '2rem 3rem'}}>
                <Spacing between="medium">
                    <h3 className="cmds-title">A structured modal has a flexible content area</h3>
                    <p>The structured modal has a structured footer. The header is optional.</p>
                    <p>The content area is flexible and comes with no padding or layout styles. This example has its own styles for the <code>children</code> prop. You should use your own class name; the inline styles are merely an example.</p>
                    <h3 className="cmds-title">Basic modal description</h3>
                    <p>A modal is a secondary window with information that catches the attention of the user and temporarily covers the content of the page, but is still within the context of the task.</p>
                    <h3 className="cmds-title">Maximum height</h3>
                    <p>The structured Modal has a maximum height value that is based on the height of the viewport, so that the modal’s total height does not exceed the height of the viewport, but the content remains scrollable. This supports the minimum viewport resolution of 1280 by 720.</p>
                    <h3 className="cmds-title">Different configurations</h3>
                    <p>The Modal can be built with different sizes and anatomy to best fit the amount of content you have. It should never completely cover the screen it belongs to.</p>
                    <h3 className="cmds-title">User interaction</h3>
                    <p>The Modal must be triggered by user interaction, but should never be triggered from another modal – a modal should never appear inside of another modal.</p>
                </Spacing>
            </div>`,
                },
            },
            size: {
                base: {
                    width: 666,
                },
                large: {
                    size: 'large',
                    children: `<React.Fragment>
                <Spacing between="base">
                    <div>
                        A modal is a secondary window with information that catches the attention of the user and temporarily covers the content of the page, but is still within the context of the task.
                    </div>
                    <div>
                        The Modal can be built with different sizes and anatomy to best fit the amount of content you have. It should never completely cover the screen it belongs to.
                    </div>
                    <Spacing below="medium">
                        The Modal must be triggered by user interaction, but should never be triggered from another modal – a modal should never appear inside of another modal.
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
            </React.Fragment>`,
                },
                custom: {
                    width: 820,
                }
            },
            onClose: {
                true: {
                    onClose: `() => {setModalActive(!isModalActive)}`,
                },
            },
            hasActions: {
                true: {
                    actions: `[
                {appearance: 'primary', text: 'Take me back', onClick: this.onClose},
                {appearance: 'link', text: 'Cancel', onClick: this.secondaryAction},
            ]`,
                },
            },
            isDismissibleOutside: {
                true: {
                    isDismissibleOutside: [true],
                },
            },
        },
        properties: {
            appearance: {
                type: 'string',
                disabledBy: {
                    appearance: ['modal'],
                },
            },
            width: {
                type: 'boolean',
                disabledBy: {
                    size: ['base', 'large']
                }
            },
            size: {
                type: 'string',
                disabledBy: {
                    size: ['base'],
                },
            },
            onClose: {
                type: 'function',
                disabledBy: {},
            },
            hasActions: {
                type: 'function',
                disabledBy: {
                    hasActions: [true],
                },
            },
            isDismissibleOutside: {
                type: 'boolean',
                disabledBy: {
                    isDismissibleOutside: [false],
                },
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <InteractiveExample
            onPropChange={(change) => onSetStateProps(change)}
            id="box"
            defaultProps={{
                appearance: ModalAppearanceKeys.modal,
                size: 'base',
                onClose: false,
                isDismissibleOutside: false,
                hasActions: true,
            }}
            attributesData={{
                Appearance: [
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ModalAppearanceKeys.modal,
                        displayName: 'Default',
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ModalAppearanceKeys.takeover,
                        displayName: 'Takeover',
                        disabledByProps: {
                            size: ['large']
                        }
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ModalAppearanceKeys.structured,
                        displayName: 'Structured',
                    },
                ],
                Size: [
                    {
                        type: 'choice',
                        propName: 'size',
                        value: 'base',
                        displayName: 'Base (width 666px)',
                    },
                    {
                        type: 'choice',
                        propName: 'size',
                        value: 'large',
                        displayName: 'Large',
                        disabledByProps: {
                            appearance: ['takeover'],
                            hasActions: [false],
                        }
                    },
                    {
                        type: 'choice',
                        propName: 'size',
                        value: 'custom',
                        displayName: 'Custom – width 820px',
                    },
                ],
                Attributes: [
                    {
                        type: 'boolean',
                        propName: 'hasActions',
                        value: false,
                        displayName: 'Modal actions',
                        disabledByProps: {
                            size: ['large']
                        }
                    },
                    {
                        type: 'boolean',
                        propName: 'hasCloseButton',
                        value: false,
                        displayName: 'Dismissible',
                    },
                    {
                        type: 'boolean',
                        propName: 'isDismissibleOutside',
                        value: false,
                        displayName: 'Dismissible outside',
                    },
                ],
            }}
            component={(componentProps) => <ModalExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
};

export {ModalExamples};
