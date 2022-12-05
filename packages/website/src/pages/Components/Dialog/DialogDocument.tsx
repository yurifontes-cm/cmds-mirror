import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {DialogPreview} from './DialogPreview';
import {DialogExamples} from './DialogExamples';
import {Guideline} from '../../../components/Guideline';
import {InteractionPanel} from '../InteractionPanel';
import {Link} from 'react-router-dom';

const DialogDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Dialog';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Dialog"
                previewSlot={<DialogPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            The Dialog is designed to be a fully flexible modal implementation giving you control over
                            anything that is used within the content area, and the size of the Dialog itself.
                        </p>
                        <p className="cmds-docs-styled-links">
                            Contents of a dialog have their own context and can involve a complex decision that is still
                            in the context of the page, such as managing tags, or selecting recipients for a campaign.
                            Simpler tasks should use <Link to="/components/inline-dialog">InlineDialog</Link>.
                        </p>
                        <p className="cmds-docs-styled-links">
                            View the <Link to="/ui-patterns/dialogs">dialog composition patterns</Link> available in our
                            UI patterns section.
                        </p>
                    </Guideline>
                }
                interactionSlot={
                    <InteractionPanel>
                        <h1 className="cmds-docs-heading-size-large">Dialog interactions</h1>
                        <p className="cmds-docs-styled-links">
                            Interactions follow the{' '}
                            <a href="https://www.w3.org/WAI/ARIA/apg/patterns/dialogmodal/">
                                WAI-ARIA Authoring practices
                            </a>{' '}
                            for Dialog modals.
                        </p>
                        <h2>Mouse behaviour</h2>
                        <ul>
                            <li>Ensure the Dialog has a way for users to dismiss the Dialog with the mouse.</li>
                            <li>
                                Dialogs can be closed by clicking outside (in the overlay area). This behaviour should
                                be disabled, and the close button removed, if the dialog is an alert dialog that
                                requires the user to make a decision.
                            </li>
                            <li>
                                If the Dialog has a close button, the Dialog should also be dismissible by clicking the
                                overlay. An exception to this is if the actions inside the Dialog are complex.
                            </li>
                        </ul>
                        <h2>Keyboard behaviour</h2>
                        <ul>
                            <li>
                                The button to trigger the Dialog needs to be able to be navigated to by the keyboard.
                            </li>
                            <li>
                                The Dialog should capture the keyboard interaction while it is active, disallowing the
                                keyboard to leave the Dialog until the Dialog is inactive.
                            </li>
                            <li>
                                The <kbd>Tab</kbd> key should cycle through focusable elements in the Dialog,{' '}
                                <kbd>Shift + Tab</kbd> will cycle in reverse.
                            </li>
                            <li>
                                If the Dialog contains a form which can be submitted, the <kbd>Enter</kbd> key should
                                submit.
                            </li>
                            <li>
                                The <kbd>Escape</kbd> key should allow the user to de-activate the Dialog.
                            </li>
                        </ul>
                        <h2>Focus behaviour</h2>
                        <ul>
                            <li>
                                When activated, the Dialog should target and focus the first focusable element
                                available. If for some reason we can't focus that element we should focus the Dialog
                                itself.
                            </li>
                            <li>
                                Pressing <kbd>Escape</kbd> to close the Dialog should return focus back to the
                                triggering button of origin.
                            </li>
                        </ul>
                    </InteractionPanel>
                }
                exampleSlot={<DialogExamples />}
            />
        </div>
    );
};

export {DialogDocument};
