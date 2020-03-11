import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Toast, Toaster} from '@cmds/toast';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Codeblock} from '@cmds/codeblock';
import {generateCodeSample} from './exampleHelpers';

const MultipleToastsExample = () => {
    const [isActive, setActive] = useState(false);
    const [toastActive, setToastActive] = useState(true);

    const [bread, createToast] = useState([
        {
            id: 'duplicate-the-curse',
            text: 'Can’t duplicate ‘The Curse – Atreyu’ right now.',
            appearance: 'error',
            onClose: () => {
                console.log('pass your own onClose event');
            },
        },
        {
            id: 'duplicate-hungry-ghost',
            text: 'Duplicating ‘Hungry Ghost – Violent Soho',
            appearance: 'caution',
        },
        {
            id: 'duplicate-waking-the-fallen',
            text: 'Successfully duplicated ‘Waking the Fallen – Avenged Sevenfold’.',
            appearance: 'success',
            onClose: () => {
                console.log('pass your own onClose event');
            },
        },
        {
            id: 'duplicate-pacific-daydream',
            text: 'Successfully duplicated ‘Pacific Daydream – Weezer’.',
            appearance: 'success',
            onClose: () => {
                console.log('pass your own onClose event');
            },
        },
    ]);

    const addBread = () => {
        createToast([
            ...bread,
            {
                id: 'aw-yes',
                text: 'You made toast! Aw yeeesss',
                appearance: 'success',
                onClose: () => {
                    console.log('Toast closed');
                },
            },
        ]);
    };

    const closeToast = () => {};

    return (
        <React.Fragment>
            <Button
                id="multiple-toast"
                appearance="secondary"
                onClick={() => {
                    setActive(!isActive);
                }}>
                <span role="img">🍞</span>&nbsp; Show multiple Toast components
            </Button>
            {isActive && (
                <React.Fragment>
                    <div
                        style={{
                            bottom: '1rem',
                            left: '1rem',
                            position: 'fixed',
                            zIndex: '3',
                        }}>
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                            <Button
                                id="dismiss-toast"
                                appearance="secondary"
                                onClick={() => {
                                    setActive(!isActive);
                                }}>
                                Hide example
                            </Button>
                            <Button id="add-bread" appearance="secondary" onClick={addBread}>
                                Add bread
                            </Button>
                        </div>
                    </div>
                    <div style={{position: 'fixed', zIndex: '3'}}>
                        <Toaster position="bottom-right">
                            {bread.map((toast) => (
                                <Toast id={toast.id} appearance={toast.appearance} onClose={toast.onClose}>
                                    <p>{toast.text}</p>
                                </Toast>
                            ))}
                        </Toaster>
                    </div>
                    <div
                        style={{
                            backgroundColor: 'rgba(236, 236, 237, 0.8)',
                            bottom: '0',
                            height: '100%',
                            left: '0',
                            marginTop: '0',
                            pointerEvents: 'none',
                            position: 'fixed',
                            right: '0',
                            top: '0',
                            width: '100%',
                            zIndex: '2',
                        }}
                    />
                </React.Fragment>
            )}
        </React.Fragment>
    );
};

interface ComponentProps {
    [key: string]: any;
}

const ToastExamplePreview = ({componentProps}: ComponentProps) => {
    const {appearance} = componentProps;

    return (
        <Toast {...componentProps}>
            {appearance === 'caution' && (
                <React.Fragment>
                    <h3 className="cmds-toast__heading">Journey off</h3>
                    <p>No new subscribers will enter the journey.</p>
                    <p>
                        Existing subscribers will continue to move through the journey steps but no emails will be sent.
                    </p>
                </React.Fragment>
            )}
            {appearance === 'success' && (
                <React.Fragment>
                    <h3 className="cmds-toast__heading">Signup forms</h3>
                    <p>
                        Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your
                        iPad.
                    </p>
                </React.Fragment>
            )}
            {appearance === 'error' && (
                <React.Fragment>
                    <p>
                        Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a>
                    </p>
                </React.Fragment>
            )}
        </Toast>
    );
};

const ToastExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSampleConfig = {
        componentName: `Toast`,
        // boolean based for now
        children: 'Send a test',
        implicitProperties: {},
        conditionalProperties: {
            appearance: {
                caution: {
                    children: `<h3 className="cmds-toast__heading">Journey off</h3>
    <p>No new subscribers will enter the journey.</p>
    <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>`,
                },
                success: {
                    children: `<h3 className="cmds-toast__heading">Signup forms</h3>
    <p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>`,
                },
                error: {
                    children: `<p>Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a></p>`,
                },
            },
        },
        properties: {
            appearance: {
                type: 'string',
                disabledBy: {},
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="toasty"
                defaultProps={{
                    appearance: 'caution',
                }}
                attributesData={{
                    Appearance: [
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'caution',
                            displayName: 'Caution (default)',
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'success',
                            displayName: 'Success',
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'error',
                            displayName: 'Error',
                        },
                    ],
                    // 'Attributes': [
                    //     {
                    //         type: 'boolean',
                    //         propName: 'hasLabel',
                    //         value: true,
                    //         displayName: 'Label',
                    //     },
                    //     {
                    //         type: 'boolean',
                    //         propName: 'hasPlaceholder',
                    //         value: true,
                    //         displayName: 'Placeholder',
                    //     },
                    //     {
                    //         type: 'boolean',
                    //         propName: 'defaultValue',
                    //         value: false,
                    //         displayName: 'Set default value',
                    //     },
                    //     {
                    //         type: 'boolean',
                    //         propName: 'hideNoOptions',
                    //         value: false,
                    //         displayName: 'Hide “No options” *',
                    //     },
                    //     {
                    //         type: 'boolean',
                    //         propName: 'isInvalid',
                    //         value: false,
                    //         displayName: 'Error state',
                    //     },
                    //     {
                    //         type: 'boolean',
                    //         propName: 'isDisabled',
                    //         value: false,
                    //         displayName: 'Disabled',
                    //     },
                    // ],
                }}
                component={(componentProps) => <ToastExamplePreview {...componentProps} />}
                code={codeSample}
            />
            <Spacing between="large">
                <Spacing between="small">
                    <h3 className="doc-h3">Positioning a group of Toasts</h3>
                    <p>
                        Click the button below to view an example of multiple instances of Toast using the{' '}
                        <code>Toaster</code> for positioning. You will need to apply <code>position: relative</code> to
                        the parent element.
                    </p>
                    <MultipleToastsExample />
                </Spacing>
                <Codeblock>{`<Toaster position="bottom-right">
    <Toast id="duplicate-the-curse" appearance="error" onClose={() => {console.log('Toast closed')}}>
        <p>Can’t duplicate ‘The Curse – Atreyu’ right now.</p>
    </Toast>
    <Toast id="duplicate-hungry-ghost" appearance="caution">
        <p>Duplicating ‘Hungry Ghost – Violent Soho’</p>
    </Toast>
    <Toast id="duplicate-waking-the-fallen" appearance="success" onClose={() => {console.log('Toast closed')}}>
        <p>Successfully duplicated ‘Waking the Fallen – Avenged Sevenfold’.</p>
    </Toast>
    <Toast id="duplicate-pacific-daydream" appearance="success" onClose={() => {console.log('Toast closed')}}>
        <p>Successfully duplicated ‘Pacific Daydream – Weezer’.</p>
    </Toast>
</Toaster>`}</Codeblock>
            </Spacing>
        </React.Fragment>
    );
};

export {ToastExamples};
