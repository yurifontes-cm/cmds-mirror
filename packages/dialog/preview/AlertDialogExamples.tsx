import React, {useState} from 'react';
import classNames from 'classnames';
import {AlertDialog} from '../src/AlertDialog';
import {Button} from '@cmds/button';

const controls = [
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Secondary button',
                id: 'hasSecondary',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasSecondary: true,
        theme: 'theme-none',
    },
}

const AlertInteractiveExample = ({controlState: exampleState}) => {

    const {hasSecondary} = exampleState;

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <div className={classNames({
            [`c-preview-dialog-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
        <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <AlertDialog
                    title="Cancel ‘My campaign 202058’?"
                    message="Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone."
                    primaryButtonSlot={
                        <Button
                            id="yes-cancel" onClick={() => {
                                setDialogActive(false);
                            }}>Yes, cancel</Button>}
                    secondaryButtonSlot={hasSecondary ? <Button appearance="link-secondary" id="no-remain" onClick={() => setDialogActive(false)}>No, remain scheduled</Button> : undefined}
                />)}

        </div>
    )
}


const examples = [
    {
        name: 'AlertDialog',
        component: AlertInteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
]

export {examples as alertDialogExamples};