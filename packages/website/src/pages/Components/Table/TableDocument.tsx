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
                techSpecDescription={
                    {
                        'table-header':
                            <p>
                                A table header. Provides “Select all” functionality and is used with selectable versions of the Tr
                                component. Should be placed directly in <code>&lt;thead&gt;</code>, and child components
                                should be Th.
                            </p>,
                        'tr':
                            <p>
                                A table row element (<code>&lt;tr&gt;</code>) that contains rows of cells within a table.
                                Also used inside of <code>&lt;thead&gt;</code> for header cell elements (<code>&lt;th&gt;</code>).
                            </p>,
                        'th':
                            <p>
                                A table header cell element (<code>&lt;th&gt;</code>) that is used to clearly describe a
                                column within a table header element (<code>&lt;thead&gt;</code>).
                            </p>,
                        'td':
                            <p>
                                A table data cell element (<code>&lt;td&gt;</code>) that is used to contain all table data
                                within a table body (<code>&lt;tbody&gt;</code>) element. Rows of cells are wrapped with
                                the table row element (<code>&lt;tr&gt;</code>).
                            </p>
                    }
                }
                guideSlot={
                    <Guideline title="Guidelines">
                        <p>
                            A Table is most commonly used to display data, which can be in the form of text, links, and
                            icons. The icons may perform actions when clicked, or open an Overflow menu. The Table
                            should never contain images.
                        </p>
                        <p>The <code>x-compact</code> density is our default setting for any data/action based table.</p>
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
