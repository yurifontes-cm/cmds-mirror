import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {CardPreview} from './CardPreview';
import {CardExamples} from './CardExamples';
import {Guideline} from '../../../components/Guideline';
import {InteractionPanel} from '../InteractionPanel';
import {Link} from 'react-router-dom';

const CardDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Card';
    }, []);
    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Card"
                previewSlot={<CardPreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            Cards are used to build collections and are only to be used when there is an action
                            associated that can be taken with the corresponding information.
                        </p>
                        <p>
                            Cards always have a primary action and can be extended with supplemental actions (e.g. pin,
                            share, create a campaign). When there is no direct action that can be taken from a set of
                            information, consider other layout options. When creating a new collection, the card
                            container is the only required element in each card. All other elements shown here are
                            optional.
                        </p>
                    </Guideline>
                }
                exampleSlot={<CardExamples />}
                interactionSlot={
                    <InteractionPanel>
                        <h1 className="cmds-docs-heading-size-large">Card Interactions</h1>
                        <p className="cmds-docs-styled-links">
                            Interactions follow the{' '}
                            <a href="https://www.w3.org/WAI/WCAG21/Understanding/content-on-hover-or-focus.html">
                                WAI-ARIA Authoring practices
                            </a>{' '}
                            for content on hover or focus.
                        </p>

                        <h2>Mouse behaviour</h2>
                        <ul>
                            <li>Items that are hidden from view must reveal on the hover of the card.</li>
                            <li>
                                Clicking on the menu follows the same rules as the{' '}
                                <Link to="/components/overflow-menu/interaction">
                                    OverflowMenu's interaction patterns
                                </Link>
                                .
                            </li>
                        </ul>

                        <h2>Keyboard behaviour</h2>
                        <ul>
                            <li>
                                Each interactive element should be accessible via the <kbd>Tab</kbd> key.
                            </li>
                            <li>
                                The menu follows the same rules as the{' '}
                                <Link to="/components/overflow-menu/interaction">
                                    OverflowMenu's interaction patterns
                                </Link>
                                .
                            </li>
                            <li>
                                The <kbd>Space bar</kbd> will activate and de-activate the favourite.
                            </li>
                            <li>
                                The <kbd>Space bar</kbd> will activate and the card's selected checkbox.
                            </li>
                        </ul>
                        <h2>Focus behaviour</h2>
                        <ul>
                            <li>
                                When the card is focused, all interactive content/actions should be visible to allow a
                                user to get to otherwise hidden items.
                            </li>
                        </ul>
                    </InteractionPanel>
                }
            />
        </div>
    );
};

export {CardDocument};
