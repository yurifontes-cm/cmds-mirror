import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {OverflowMenuPreview} from './OverflowMenuPreview';
import {OverflowMenuExamples} from './OverflowMenuExamples';
import {Guideline} from '../../../components/Guideline';
import {InteractionPanel} from '../InteractionPanel';

const OverflowMenuDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | OverflowMenu';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="OverflowMenu"
                previewSlot={<OverflowMenuPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            An Overflow menu contains additional actions available to the user, and are usually
                            infrequent or dangerous actions such as Copy or Delete. An Overflow menu shouldn’t
                            be used for navigation.
                        </p>
                        <p>
                            The Delete action should always be displayed as a destructive action and have a divider above
                            it, unless it is the only item in the menu. Other items may be placed between the divider and
                            the Delete action, and the divider can be used to establish hierarchy.
                        </p>
                    </Guideline>
                }
                exampleSlot={<OverflowMenuExamples />}
                interactionSlot={
                    <InteractionPanel>
                        <h1 className="cmds-docs-heading-size-large">OverflowMenu interactions</h1>
                        <p className="cmds-docs-styled-links">
                            Interactions follow the{' '}
                            <a href="https://www.w3.org/TR/wai-aria-practices-1.1/examples/menu-button/menu-button-actions.html">
                                WAI-ARIA Authoring practices
                            </a>{' '}
                            for Menu button actions.
                        </p>
                        <h2>Mouse behaviour</h2>
                        <ul>
                            <li>
                                Clicking on the trigger button will activate the menu, clicking again will close it.
                            </li>
                            <li>Clicking outside of the menu will close the menu.</li>
                            <li>Clicking a menu item will trigger an action, or trigger a navigation.</li>
                        </ul>
                        <h2>Keyboard behaviour</h2>
                        <ul>
                            <li>
                                The button to trigger the OverflowMenu needs to be able to be navigated to by the
                                keyboard.
                            </li>

                            <li>
                                The menu should capture the keyboard interaction while it is active, disallowing the
                                keyboard to leave the menu until the menu is inactive.
                            </li>

                            <li>
                                The <kbd>Tab</kbd> should close the menu and focus the next focusable element,{' '}
                                <kbd>Shift + Tab</kbd> should close the menu and focus the previously focusable element.
                            </li>

                            <li>
                                The <kbd>Escape</kbd> key should allow the user to de-activate the menu.
                            </li>

                            <li>
                                The <kbd>Enter</kbd> or the <kbd>Space</kbd> keys on the trigger should activate the
                                menu.
                            </li>

                            <li>
                                The <kbd>Down arrow</kbd> key on the trigger should activate the menu and focus the
                                first item.
                            </li>

                            <li>
                                The <kbd>Up arrow</kbd> key on the trigger should activate the menu and focus the last
                                item.
                            </li>

                            <li>
                                The <kbd>Home</kbd> key while on a menu item should return to the first item, the{' '}
                                <kbd>End</kbd> key should go to the last item.
                            </li>

                            <li>
                                The <kbd>A-Z</kbd> keys on the menu items, should move to the next matching menu link of
                                that letter, if there are none available focus will not move.
                            </li>
                        </ul>
                        <h2>Focus behaviour</h2>
                        <ul>
                            <li>When activated, the first focusable element should be focused.</li>
                            <li>
                                When de-activated by the <kbd>escape</kbd> key, the trigger button should be focused.
                            </li>
                        </ul>
                    </InteractionPanel>
                }
            />
        </div>
    );
};

export {OverflowMenuDocument};
