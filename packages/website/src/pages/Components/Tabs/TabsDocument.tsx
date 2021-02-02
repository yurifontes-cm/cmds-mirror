import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {TabsPreview} from './TabsPreview';
import {TabsExamples} from './TabsExamples';
import {Guideline} from '../../../components/Guideline';
import {InteractionPanel} from '../InteractionPanel';

const TabsDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Tabs';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Tabs"
                previewSlot={<TabsPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Tabs should group similar information on the same page. Tab labels should clearly and simply
                            describe the associated tab’s content, setting user expectations for what is within the tab.
                        </p>
                        <p> Tab labels should not consist of anything other than text. </p>
                        <p>Any content can be included inside of a tab.</p>
                    </Guideline>
                }
                exampleSlot={<TabsExamples />}
                interactionSlot={
                    <InteractionPanel>
                        <h1 className="cmds-docs-heading-size-large">Tabs interactions</h1>
                        <p className="cmds-docs-styled-links">
                            Interactions follow the{' '}
                            <a href="https://www.w3.org/TR/wai-aria-practices-1.1/examples/tabs/tabs-1/tabs.html">
                                WAI-ARIA Authoring practices
                            </a>{' '}
                            for Tabs with automatic activation.
                        </p>

                        <h2>Mouse behaviour</h2>
                        <ul>
                            <li>
                                Clicking on any tab label will focus that tab label and switch the tab to that
                                particular content tab.
                            </li>
                        </ul>

                        <h2>Keyboard behaviour</h2>
                        <ul>
                            <li>
                                While the tabs are focused, pressing <kbd>ArrowRight</kbd> will switch to the next tab
                                label and activate that tab, if there is no next tab, it will switch to the first tab.
                            </li>

                            <li>
                                While the tabs are focused, pressing <kbd>ArrowLeft</kbd> will switch to the previous
                                tab label and activate that tab, if there is no previous tab, it will switch to the last
                                tab.
                            </li>
                        </ul>
                    </InteractionPanel>
                }
            />
        </div>
    );
};

export {TabsDocument};
