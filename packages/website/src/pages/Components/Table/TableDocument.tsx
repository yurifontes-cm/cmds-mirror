import React, {useEffect, useState} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {TablePreview} from './TablePreview';
import {TableExamples} from './TableExamples';
import {Guideline} from '../../../components/Guideline';
import {InteractionPanel} from '../InteractionPanel';
import {Link} from 'react-router-dom';

const TableDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Table';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Table"
                previewSlot={<TablePreview />}
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            A Table is most commonly used to display data, which can be in the form of text, links, and
                            icons. The icons may perform actions when clicked, or open an Overflow menu. The Table
                            should never contain images.
                        </p>
                        <p>x-compact density is our default for any data/action based table.</p>
                    </Guideline>
                }
                exampleSlot={<TableExamples />}
                interactionSlot={
                    <InteractionPanel>
                        <h1 className="cmds-docs-heading-size-large">Table interactions</h1>
                        <p className="cmds-docs-styled-links">
                            Interactions follow the{' '}
                            <a href="https://www.w3.org/WAI/WCAG21/Understanding/content-on-hover-or-focus.html">
                                WAI-ARIA Authoring practices
                            </a>{' '}
                            for content on hover or focus.
                        </p>

                        <h2>Mouse behaviour</h2>
                        <ul>
                            <li>Items that are hidden from view must reveal on the hover of a row.</li>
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
                                While a row is focused, you should be able to access all interactive elements via the{' '}
                                <kbd>Tab</kbd> key.
                            </li>
                        </ul>
                        <h2>Focus behaviour</h2>
                        <ul>
                            <li>When a row is focused, all interactive content/actions should be visible.</li>
                        </ul>
                    </InteractionPanel>
                }
            />
        </div>
    );
};

export {TableDocument};
