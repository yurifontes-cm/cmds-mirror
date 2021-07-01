import React, {useState} from 'react';
import {AlertDialog} from '../src/AlertDialog';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Steps} from '@cmds/steps';
import {Typeahead} from '@cmds/typeahead';
import {Tabs, Tab} from '@cmds/tabs';

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Dialog (default)',
                id: 'dialog',
                default: true,
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
    },
}

const AlertInteractiveExample = ({controlState: exampleState}) => {

    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <div>
        <Button id="alert-dialog" onClick={() => setDialogActive(true)}>
                Open dialog example
            </Button>
            {isDialogActive && (
        <AlertDialog
            title="Cancel ‘My campaign 202058’?"
            descriptionSlot={<p>Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone.</p>}
            primaryButtonSlot={<Button
                id="yes-cancel" onClick={() => {
                setDialogActive(false);
            }}>Yes, cancel</Button>}
            secondaryButtonSlot={<Button appearance="link-secondary" id="no-remain">No, remain scheduled</Button>}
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