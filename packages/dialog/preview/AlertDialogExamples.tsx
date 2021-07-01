import React, {useState} from 'react';
import {AlertDialog} from '../src/AlertDialog';
import {Button} from '@cmds/button';

// one button
// two buttons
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
];

const controlSetup = {
    controls,
    defaultState: {
        hasSecondary: true,
    },
}

const AlertInteractiveExample = ({controlState: exampleState}) => {

    const {hasSecondary} = exampleState;

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <div>
        <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <AlertDialog
                    title="Cancel ‘My campaign 202058’?"
                    description={<p>Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone.</p>}
                    primaryButtonSlot={
                        <Button
                            id="yes-cancel" onClick={() => {
                                setDialogActive(false);
                            }}>Yes, cancel</Button>}
                    secondaryButtonSlot={hasSecondary ? <Button appearance="link-secondary" id="no-remain">No, remain scheduled</Button> : undefined}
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