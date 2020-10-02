import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {InlineDialogPreview} from './InlineDialogPreview';
import {InlineDialogExamples} from './InlineDialogExamples';
import {Guideline} from '../../../components/Guideline';
import {InteractionPanel} from '../InteractionPanel';

const InlineDialogDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | InlineDialog';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="InlineDialog"
                previewSlot={<InlineDialogPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p className="cmds-docs-styled-links">
                            The Inline Dialog is a user triggered popup which can contain anything except menu items and
                            contains focus behaviour and keyboard interactions for closing. For menu items, use&nbsp;
                            <a href="/#/components/overflow-menu">OverflowMenu</a>.
                        </p>
                    </Guideline>
                }
                interactionSlot={
                    <InteractionPanel>
                        <h1 className="cmds-docs-heading-size-large">InlineDialog Interactions</h1>
                        <p className="cmds-docs-styled-links">
                            Interactions follow the{' '}
                            <a href="https://www.w3.org/TR/wai-aria-practices-1.1/#dialog_modal">
                                WAI-ARIA Authoring practices
                            </a>{' '}
                            for Dialog modals.
                        </p>
                        <h2>Mouse behaviour</h2>
                        <ul>
                            <li>Ensure the InlineDialog has a way for users to dismiss the dialog with the mouse.</li>
                            <li>
                                Dialogs can be closed by clicking outside (in the overlay area), if an action must be
                                taken to proceed, disable this behaviour.
                            </li>
                        </ul>
                        <h2>Keyboard behaviour</h2>
                        <ul>
                            <li>
                                The button to trigger the InlineDialog needs to be able to be navigated to by the
                                keyboard.
                            </li>
                            <li>
                                The InlineDialog should capture the keyboard interaction while it is active, disallowing
                                the keyboard to leave the dialog until the dialog is inactive.
                            </li>
                            <li>
                                The <kbd>Tab</kbd> key should cycle through focusable elements in the dialog,{' '}
                                <kbd>Shift + Tab</kbd> will cycle in reverse.
                            </li>
                            <li>
                                If the InlineDialog contains a form which can be submitted, the <kbd>Enter</kbd> key
                                should submit.
                            </li>
                            <li>
                                The <kbd>Escape</kbd> key should allow the user to de-activate the dialog.
                            </li>
                        </ul>
                        <h2>Focus behaviour</h2>
                        <ul>
                            <li>
                                When activated, the InlineDialog should target and focus the first focusable element
                                available. If for some reason we can't focus that element we should focus the dialog
                                itself.
                            </li>
                            <li>
                                Pressing <kbd>Escape</kbd> to close the InlineDialog should return focus back to the
                                triggering button of origin.
                            </li>
                        </ul>
                    </InteractionPanel>
                }
                exampleSlot={<InlineDialogExamples />}
            />
        </div>
    );
};

export {InlineDialogDocument};
