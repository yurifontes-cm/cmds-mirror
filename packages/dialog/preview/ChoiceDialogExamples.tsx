import React, {useState} from 'react';
import {ChoiceDialog} from '../src/ChoiceDialog';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';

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

const ChoiceDialogInteractiveExample = ({controlState: exampleState}) => {

    const {hasSecondary} = exampleState;

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <div>
        <Button id="choice-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
                <ChoiceDialog
                    onClose={() => {
                        setDialogActive(false);
                    }}
                    title="Edit campaign name"
                    primaryButtonSlot={
                        <Button
                            id="save" onClick={() => {
                                setDialogActive(false);
                            }}>Save</Button>}
                    secondaryButtonSlot={hasSecondary ? <Button appearance="link-secondary" id="cancel">Cancel</Button> : undefined}
                >
                    <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                </ChoiceDialog>)}

        </div>
    )
}


const examples = [
    {
        name: 'ChoiceDialog',
        component: ChoiceDialogInteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
]

export {examples as choiceDialogExamples};