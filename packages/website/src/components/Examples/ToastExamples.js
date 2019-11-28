import React, {useState} from 'react';
import {Toast, Toaster} from '@cmds/toast';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {CodeBlock} from '~components/CodeBlock';

const MultipleToastsExample = () => {
    const [isActive, setActive] = useState(false);
    const [toastActive, setToastActive] = useState(true);

    const [bread, createToast] = useState([
        {
            id: 'duplicate-the-curse',
            text: 'Can’t duplicate ‘The Curse – Atreyu’ right now.',
            appearance: 'error',
            onClose: () => {console.log('pass your own onClose event')}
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
            onClose: () => {console.log('pass your own onClose event')}
        },
        {
            id: 'duplicate-pacific-daydream',
            text: 'Successfully duplicated ‘Pacific Daydream – Weezer’.',
            appearance: 'success',
            onClose: () => {console.log('pass your own onClose event')}
        },
    ]);

    const addBread = () => {
        createToast([
            ...bread,
            {
                id: 'aw-yes',
                text: 'You made toast! Aw yeeesss',
                appearance: 'success',
                onClose: () => {console.log('Toast closed')},
            },
        ]);
    }

    const closeToast = () => {

    }

    return (
        <React.Fragment>
            <Button
                id="multiple-toast"
                appearance="secondary"
                onClick={() => {setActive(!isActive)}}
            >
                <span role="img">🍞</span>&nbsp;
                Show multiple Toast components
            </Button>
            {isActive && (
                <React.Fragment>
                <div style={{
                    bottom: '1rem',
                    left: '1rem',
                    position: 'fixed',
                    zIndex: '3'
                }}>
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                        <Button
                            id="dismiss-toast"
                            appearance="secondary"
                            onClick={() => {setActive(!isActive)}}
                        >
                            Hide example
                        </Button>
                        <Button
                            id="add-bread"
                            appearance="secondary"
                            onClick={addBread}
                        >
                            Add bread
                        </Button>
                    </div>
                </div>
                <div style={{position: 'fixed', zIndex: '3'}}>
                    <Toaster position="bottom-right">
                        {bread.map((toast) => (
                            <Toast
                                id={toast.id}
                                appearance={toast.appearance}
                                onClose={toast.onClose}
                            >
                                <p>{toast.text}</p>
                            </Toast>
                        ))}
                    </Toaster>
                </div>
                <div style={{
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
                }} />
                </React.Fragment>
            )}
        </React.Fragment>
    );
}

const ToastExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="large">
            <Spacing childrenSize="small">
                <h3 className="doc-h3">Caution (default)</h3>
                <Toast>
                    <h3 className="cmds-toast__heading">Journey off</h3>
                    <p>No new subscribers will enter the journey.</p>
                    <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
                </Toast>
            </Spacing>
            <Spacing childrenSize="small">
                <h3 className="doc-h3">Success</h3>
                <Toast appearance="success">
                    <h3 className="cmds-toast__heading">Signup forms</h3>
                    <p>Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.</p>
                </Toast>
            </Spacing>
            <Spacing childrenSize="small">
                <h3 className="doc-h3">Error</h3>
                <Toast appearance="error">
                    <p>Can’t duplicate ‘The Curse – Atreyu’ right now. <a href="#">Refresh</a></p>
                </Toast>
            </Spacing>
            <CodeBlock>
{`<Toast>
    <h3 className="cmds-toast__heading">Toast heading</h3>
    <p>Toast text</p>
</Toast>

<Toast appearance="success">
    <h3 className="cmds-toast__heading">Toast heading</h3>
    <p>Toast text</p>
</Toast>

<Toast appearance="error">
    <h3 className="cmds-toast__heading">Toast heading</h3>
    <p>Toast text</p>
</Toast>`}
            </CodeBlock>
            <Spacing childrenSize="small">
                <h3 className="doc-h3">Positioning a group of Toasts</h3>
                <p>Click the button below to view an example of multiple instances of Toast using the <code>Toaster</code> for positioning. You will need to apply <code>position: relative</code> to the parent element.</p>
                <MultipleToastsExample />
            </Spacing>
            <CodeBlock>
{`<Toaster position="bottom-right">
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
</Toaster>`}
            </CodeBlock>
        </Spacing>
    </React.Fragment>
);

export {ToastExamples};
