import React, {useState} from 'react';
import {ChoiceDialog} from '../src/ChoiceDialog';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';
import {Spacing} from '@cmds/spacing';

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
                        <div>
                        <Button
                            size="full"
                            id="save" onClick={() => {
                                setDialogActive(false);
                            }}>Save</Button></div>}
                    secondaryButtonSlot={hasSecondary ? <Button appearance="link-secondary" id="cancel">Cancel</Button> : undefined}
                >
                    <div>
                    <Spacing between="medium">
                        <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                        <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                        <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                        <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                        <Input id="campaign-name" label="Name your campaign" onChange={() => {}} />
                    </Spacing>
                    </div>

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