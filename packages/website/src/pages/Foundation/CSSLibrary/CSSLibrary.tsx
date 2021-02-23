import React, {useEffect} from 'react';
import './CSSLibrary.css';
import {PageHeading} from '../../../components/PageHeading';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {LayoutExample} from '../Layout/LayoutExample';
import {LayoutPageTitle} from '../Layout/LayoutPageTitle';
import {LayoutPagePrimaryButton} from '../Layout/LayoutPagePrimaryButton';
import {LayoutCardItem} from '../Layout/LayoutCardItem';
import {Spacing} from '@cmds/spacing';
import {CopyButton} from '../../../components/CopyButton';
import {LinkIcon} from '../../../components/Icon';
import {useLocation, Link} from 'react-router-dom';

import {HeadingWithLink} from '../../../components/HeadingLink';

export const cssLibData = [
    {
        id: 'layout-grouping',
        name: 'Layout grouping',
        items: [
            {
                name: 'cmds-g-layout-grouping',
                description: 'Groups elements together with 24px of horizontal spacing between them.',
            },
            {
                name: 'cmds-g-layout-grouping cmds-g-layout-grouping--small',
                description: 'Groups elements together with 16px of horizontal spacing between them.',
            },
            {
                name: 'cmds-g-layout-grouping cmds-g-layout-grouping--tiny',
                description: 'Groups elements together with 8px of horizontal spacing between them.',
            },
        ],
    },
    {
        id: 'layout-center-alignment',
        name: 'Layout center alignment',
        items: [
            {
                name: 'cmds-g-layout-vertical-center',
                description: 'Vertically aligns the children of an element.',
            },
            {
                name: 'cmds-g-layout-horizontal-center',
                description: 'Horizontally aligns the children of an element.',
            },
        ],
    },
    {
        id: 'layout-pinned',
        name: 'Pinned layout',
        items: [
            {
                name: 'cmds-g-layout-pinned',
                description: 'Pins children of an element to the edges of the element. If there are more than two children it will evenly space the child elements horizontally.',
            },
        ],
    },
    {
        id: 'text-content-utilities',
        name: 'Text content utilities',
        items: [
            {
                name: 'cmds-g-break-word',
                description: 'Breaks a very long word or string to a new line, at the point at which it would normally overflow.',
            },
            {
                name: 'cmds-g-line-clamp',
                description: 'Truncates a piece of text to two lines and appends an ellipsis.',
            },
            {
                name: 'cmds-g-single-line-clamp',
                description: 'Truncates a piece of text to one line and appends an ellipsis.',
            },
        ],
    },
    {
        id: 'visibility',
        name: 'Visibility',
        items: [
            {
                name: 'cmds-g-visuallyhidden',
                description: 'Hides an element visually, but keeps it screenreader-accessible.',
            },
            {
                name: 'cmds-g-hidden',
                description: 'Hides an element from both screenreaders and browsers.',
            },
            {
                name: 'cmds-g-invisible',
                description: 'Hides an element visually and from screenreaders, but maintain layout.',
            },
        ],
    },
    {
        id: 'positioning',
        name: 'Positioning',
        items: [
            {
                name: 'cmds-g-position-top-left',
                description: 'Positions a child element in the top left, relative to its parent.',
            },
            {
                name: 'cmds-g-position-top-right',
                description: 'Positions a child element in the top right, relative to its parent.',
            },
            {
                name: 'cmds-g-position-bottom-right',
                description: 'Positions a child element in the bottom right, relative to its parent.',
            },
            {
                name: 'cmds-g-position-bottom-left',
                description: 'Positions a child element in the bottom left, relative to its parent.',
            },
            {
                name: 'cmds-g-position-bottom-center',
                description: 'Positions a child element in the bottom center, relative to its parent.',
            },
            {
                name: 'cmds-g-position-top-center',
                description: 'Positions a child element in the top center, relative to its parent.',
            },
            {
                name: 'cmds-g-position-center-right',
                description: 'Positions a child element in the center right, relative to its parent.',
            },
            {
                name: 'cmds-g-position-center-left',
                description: 'Positions a child element in the center left, relative to its parent.',
            },
        ],
    },
    {
        id: 'contained-widths',
        name: 'Contained widths',
        items: [
            {
                name: 'cmds-g-layout-contain-center',
                description: 'Centers a contained width layout wrapper.',
            },
            {
                name: 'cmds-g-layout-contain-192',
                description: 'Applies a maximum width of 192px.',
            },
            {
                name: 'cmds-g-layout-contain-232',
                description: 'Applies a maximum width of 232px.',
            },
            {
                name: 'cmds-g-layout-contain-304',
                description: 'Applies a maximum width of 304px.',
            },
            {
                name: 'cmds-g-layout-contain-400',
                description: 'Applies a maximum width of 400px.',
            },
            {
                name: 'cmds-g-layout-contain-480',
                description: 'Applies a maximum width of 480px.',
            },
            {
                name: 'cmds-g-layout-contain-560',
                description: 'Applies a maximum width of 560px.',
            },
            {
                name: 'cmds-g-layout-contain-664',
                description: 'Applies a maximum width of 664px.',
            },
            {
                name: 'cmds-g-layout-contain-768',
                description: 'Applies a maximum width of 768px.',
            },
            {
                name: 'cmds-g-layout-contain-800',
                description: 'Applies a maximum width of 800px.',
            },
            {
                name: 'cmds-g-layout-contain-896',
                description: 'Applies a maximum width of 896px.',
            },
            {
                name: 'cmds-g-layout-contain-960',
                description: 'Applies a maximum width of 960px.',
            },
            {
                name: 'cmds-g-layout-contain-1200',
                description: 'Applies a maximum width of 1200px.',
            },
            {
                name: 'cmds-g-layout-contain-1600',
                description: 'Applies a maximum width of 1600px.',
            },
        ],
    },
];

const CSSLibrary = ({routeProps}) => {
    useEffect(() => {
        document.title = 'CMDS Website | CSS Library';
    }, []);

    return (
        <div>
            <PageHeading
                title="CSS Library"
                introduction="CSS classes for layout, typography, visibility and positioning to help maintain consistency and save time."
            />
            <div className="cmds-docs-typography">
                <HeadingWithLink component={<h2>Layout grouping</h2>} id="layout-grouping" />
            </div>
            <Table>
                <thead>
                    <Tr>
                        <Th width="35%">Class</Th>
                        <Th>Description</Th>
                    </Tr>
                </thead>
                <tbody>
                    <Tr>
                        <Td>
                            <CopyButton style={{textAlign: 'left'}}>
                                <code>cmds-g-layout-grouping</code>
                            </CopyButton>
                        </Td>
                        <Td>Groups elements together with 24px of horizontal spacing between them.</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <CopyButton style={{textAlign: 'left'}}>
                                <code>cmds-g-layout-grouping cmds-g-layout-grouping--small</code>
                            </CopyButton>
                        </Td>
                        <Td>Groups elements together with 16px of horizontal spacing between them.</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            <CopyButton style={{textAlign: 'left'}}>
                                <code>cmds-g-layout-grouping cmds-g-layout-grouping--tiny</code>
                            </CopyButton>
                        </Td>
                        <Td>Groups elements together with 8px of horizontal spacing between them.</Td>
                    </Tr>
                </tbody>
            </Table>
            <div className="cmds-docs-typography">
                <h3>Layout grouping</h3>
                <LayoutExample>
                    <Spacing inside="base" between="base">
                        <div className="cmds-g-layout-grouping">
                            <div className="cmds-docs-css-library-icon cmds-docs-css-library-icon--square"></div>
                            <div className="cmds-docs-css-library-icon"></div>
                            <div>Supplementary text</div>
                        </div>
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                            <LayoutPagePrimaryButton />
                            <div>Supplementary text</div>
                        </div>
                    </Spacing>
                </LayoutExample>
                <h3>Layout grouping: Small</h3>
                <LayoutExample>
                    <Spacing inside="base" between="base">
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                            <div className="cmds-docs-css-library-icon cmds-docs-css-library-icon--square"></div>
                            <div className="cmds-docs-css-library-icon"></div>
                            <div>Supplementary text</div>
                        </div>
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                            <LayoutPagePrimaryButton />
                            <div>Supplementary text</div>
                        </div>
                    </Spacing>
                </LayoutExample>
                <h3>Layout grouping: Tiny</h3>
                <LayoutExample>
                    <Spacing inside="base" between="base">
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                            <div className="cmds-docs-css-library-icon cmds-docs-css-library-icon--square"></div>
                            <div className="cmds-docs-css-library-icon"></div>
                            <div>Supplementary text</div>
                        </div>
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                            <LayoutPagePrimaryButton />
                            <div>Supplementary text</div>
                        </div>
                    </Spacing>
                </LayoutExample>
                <HeadingWithLink component={<h2>Layout center alignment</h2>} id="layout-center-alignment" />
                <Table>
                    <thead>
                        <Tr>
                            <Th width="35%">Class</Th>
                            <Th>Description</Th>
                        </Tr>
                    </thead>
                    <tbody>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-vertical-center</code>
                                </CopyButton>
                            </Td>
                            <Td>Vertically aligns the children of an element.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-horizontal-center</code>
                                </CopyButton>
                            </Td>
                            <Td>Horizontally aligns the children of an element.</Td>
                        </Tr>
                    </tbody>
                </Table>
                <h3>Vertically centered</h3>
                <LayoutExample>
                    <Spacing inside="base">
                        <div className="cmds-g-layout-vertical-center">
                            <div style={{marginRight: '24px', width: '200px'}}>
                                <LayoutCardItem />
                            </div>
                            <div>
                                <Spacing bottom="medium">
                                    <LayoutPageTitle />
                                </Spacing>
                                <LayoutPagePrimaryButton />
                            </div>
                        </div>
                    </Spacing>
                </LayoutExample>
                <h3>Horizontally centered</h3>
                <LayoutExample>
                    <Spacing inside="base">
                        <div className="cmds-g-layout-horizontal-center">
                            <div style={{display: 'flex', flexDirection: 'column'}}>
                                <LayoutPageTitle />
                                <Spacing top="medium">
                                    <div style={{width: '400px'}}>
                                        <LayoutCardItem />
                                    </div>
                                </Spacing>
                            </div>
                        </div>
                    </Spacing>
                </LayoutExample>
                <HeadingWithLink component={<h2>Pinned layout</h2>} id="pinned-layout" />
                <Table>
                    <thead>
                        <Tr>
                            <Th width="35%">Class</Th>
                            <Th>Description</Th>
                        </Tr>
                    </thead>
                    <tbody>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-pinned</code>
                                </CopyButton>
                            </Td>
                            <Td>
                                Pins children of an element to the edges of the element. If there are more than two
                                children it will evenly space the child elements horizontally.
                            </Td>
                        </Tr>
                    </tbody>
                </Table>
                <h3>Pinned layout: 2 items</h3>
                <LayoutExample>
                    <Spacing inside="base">
                        <div className="cmds-g-layout-pinned">
                            <LayoutPageTitle />
                            <LayoutPagePrimaryButton />
                        </div>
                    </Spacing>
                </LayoutExample>
                <h3>Pinned layout: 3 items</h3>
                <LayoutExample>
                    <Spacing inside="base">
                        <div className="cmds-g-layout-pinned">
                            <LayoutPageTitle />
                            <div className="cmds-docs-css-library-icon"></div>
                            <LayoutPagePrimaryButton />
                        </div>
                    </Spacing>
                </LayoutExample>
                <HeadingWithLink component={<h2>Text content utilities</h2>} id="text-content" />
                <Table>
                    <thead>
                        <Tr>
                            <Th width="35%">Class</Th>
                            <Th>Description</Th>
                        </Tr>
                    </thead>
                    <tbody>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-break-word</code>
                                </CopyButton>
                            </Td>
                            <Td>
                                Breaks a very long word or string to a new line, at the point at which it would normally
                                overflow.
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-line-clamp</code>
                                </CopyButton>
                            </Td>
                            <Td>Truncates a piece of text to two lines and appends an ellipsis.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-single-line-clamp</code>
                                </CopyButton>
                            </Td>
                            <Td>Truncates a piece of text to one line and appends an ellipsis.</Td>
                        </Tr>
                    </tbody>
                </Table>
                <div className="cmds-docs-css-library-example-grid cmds-docs-css-library-example-grid--3-col">
                    <div className="cmds-docs-css-library-example-wrapper">
                        <h3>Break word</h3>
                        <div className="cmds-docs-css-library-example">
                            <Spacing inside="base">
                                <div className="cmds-g-break-word">
                                    Donaudampfschifffahrtselektrizitätenhauptbetriebswerk
                                </div>
                            </Spacing>
                        </div>
                    </div>
                    <div className="cmds-docs-css-library-example-wrapper">
                        <h3>Line clamp: 2 lines</h3>
                        <div className="cmds-docs-css-library-example">
                            <Spacing inside="base">
                                <div className="cmds-g-line-clamp">
                                    CSS classes for layout, typography, visibility and positioning to help maintain
                                    consistency and save time.
                                </div>
                            </Spacing>
                        </div>
                    </div>
                    <div className="cmds-docs-css-library-example-wrapper">
                        <h3>Line clamp: 1 line</h3>
                        <div className="cmds-docs-css-library-example">
                            <Spacing inside="base">
                                <div className="cmds-g-single-line-clamp">
                                    CSS classes for layout, typography, visibility and positioning to help maintain
                                    consistency and save time.
                                </div>
                            </Spacing>
                        </div>
                    </div>
                </div>
                <HeadingWithLink component={<h2>Typography</h2>} id="typography" />
                <Table>
                    <thead>
                        <Tr>
                            <Th width="30%">Class</Th>
                            <Th width="30%">Description</Th>
                            <Th>Example</Th>
                        </Tr>
                    </thead>
                    <tbody>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-title</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a title styling of 24px with 500 font weight.</Td>
                            <Td>
                                <p className="cmds-title">Name this campaign</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-title--large</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a title styling of 36px with 500 font weight.</Td>
                            <Td>
                                <p className="cmds-title--large">Manage subscribers</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-title--x-large</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a title styling of 42px with 500 font weight.</Td>
                            <Td>
                                <p className="cmds-title--x-large">Manage subscribers</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-size--3x-large</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font size of 42px.</Td>
                            <Td>
                                <p className="cmds-font-size--3x-large">Campaigns</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-size--2x-large</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font size of 36px.</Td>
                            <Td>
                                <p className="cmds-font-size--2x-large">Campaigns</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-size--x-large</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font size of 24px.</Td>
                            <Td>
                                <p className="cmds-font-size--x-large">What is the subject line?</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-size--large</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font size of 18px.</Td>
                            <Td>
                                <p className="cmds-font-size--large">Preheader text</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-size--base</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font size of 16px.</Td>
                            <Td>
                                <p className="cmds-font-size--base">
                                    The campaign name is shown in your reports and your email archive.
                                </p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-size--small</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font size of 14px.</Td>
                            <Td>
                                <p className="cmds-font-size--small">You are logged in as xyz@domainname.com.</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-size--x-small</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font size of 12px.</Td>
                            <Td>
                                <p className="cmds-font-size--x-small">2 subscribed</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-weight--normal</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font weight of 400.</Td>
                            <Td>
                                <p className="cmds-font-weight--normal">Name this campaign</p>
                            </Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-font-weight--medium</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a font weight of 500.</Td>
                            <Td>
                                <p className="cmds-font-weight--medium">Name this campaign</p>
                            </Td>
                        </Tr>
                    </tbody>
                </Table>
                <HeadingWithLink component={<h2>Visibility</h2>} id="visibility" />
                <Table>
                    <thead>
                        <Tr>
                            <Th width="35%">Class</Th>
                            <Th>Description</Th>
                        </Tr>
                    </thead>
                    <tbody>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-visuallyhidden</code>
                                </CopyButton>
                            </Td>
                            <Td>Hides an element visually, but keeps it screenreader-accessible.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-hidden</code>
                                </CopyButton>
                            </Td>
                            <Td>Hides an element from both screenreaders and browsers.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-invisible</code>
                                </CopyButton>
                            </Td>
                            <Td>Hides an element visually and from screenreaders, but maintain layout.</Td>
                        </Tr>
                    </tbody>
                </Table>
                <HeadingWithLink component={<h2>Positioning</h2>} id="positioning" />
                <Table>
                    <thead>
                        <Tr>
                            <Th width="35%">Class</Th>
                            <Th>Description</Th>
                        </Tr>
                    </thead>
                    <tbody>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-position-top-left</code>
                                </CopyButton>
                            </Td>
                            <Td>Positions a child element in the top left, relative to its parent.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-position-top-right</code>
                                </CopyButton>
                            </Td>
                            <Td>Positions a child element in the top right, relative to its parent.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-position-bottom-right</code>
                                </CopyButton>
                            </Td>
                            <Td>Positions a child element in the bottom right, relative to its parent.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-position-bottom-left</code>
                                </CopyButton>
                            </Td>
                            <Td>Positions a child element in the bottom left, relative to its parent.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-position-bottom-center</code>
                                </CopyButton>
                            </Td>
                            <Td>Positions a child element in the bottom center, relative to its parent.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-position-top-center</code>
                                </CopyButton>
                            </Td>
                            <Td>Positions a child element in the top center, relative to its parent.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-position-center-right</code>
                                </CopyButton>
                            </Td>
                            <Td>Positions a child element in the center right, relative to its parent.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-position-center-left</code>
                                </CopyButton>
                            </Td>
                            <Td>Positions a child element in the center left, relative to its parent.</Td>
                        </Tr>
                    </tbody>
                </Table>
                <h3>Positioning example</h3>
                <p>
                    Every element in the box is a child of the same parent, that has <code>position: relative</code>{' '}
                    set.
                </p>
                <LayoutExample>
                    <Spacing inside="base" between="base">
                        <div style={{position: 'relative', height: '500px'}}>
                            <div
                                className="cmds-g-position-top-left"
                                style={{
                                    backgroundColor: 'mistyrose',
                                    borderRadius: 'var(--cmds-docs-border-radius-round)',
                                    padding: 'var(--cmds-docs-spacing-16)',
                                    textAlign: 'center',
                                    width: '180px',
                                }}>
                                top left
                            </div>
                            <div
                                className="cmds-g-position-top-right"
                                style={{
                                    backgroundColor: 'antiquewhite',
                                    borderRadius: 'var(--cmds-docs-border-radius-round)',
                                    padding: 'var(--cmds-docs-spacing-16)',
                                    textAlign: 'center',
                                    width: '180px',
                                }}>
                                top right
                            </div>
                            <div
                                className="cmds-g-position-bottom-right"
                                style={{
                                    backgroundColor: 'lemonchiffon',
                                    borderRadius: 'var(--cmds-docs-border-radius-round)',
                                    padding: 'var(--cmds-docs-spacing-16)',
                                    textAlign: 'center',
                                    width: '180px',
                                }}>
                                bottom right
                            </div>
                            <div
                                className="cmds-g-position-bottom-left"
                                style={{
                                    backgroundColor: 'aliceblue',
                                    borderRadius: 'var(--cmds-docs-border-radius-round)',
                                    padding: 'var(--cmds-docs-spacing-16)',
                                    textAlign: 'center',
                                    width: '180px',
                                }}>
                                bottom left
                            </div>
                            <div
                                className="cmds-g-position-bottom-center"
                                style={{
                                    backgroundColor: '#e1f5d3',
                                    borderRadius: 'var(--cmds-docs-border-radius-round)',
                                    padding: 'var(--cmds-docs-spacing-16)',
                                    textAlign: 'center',
                                    width: '180px',
                                }}>
                                bottom center
                            </div>
                            <div
                                className="cmds-g-position-top-center"
                                style={{
                                    backgroundColor: 'whitesmoke',
                                    borderRadius: 'var(--cmds-docs-border-radius-round)',
                                    padding: 'var(--cmds-docs-spacing-16)',
                                    textAlign: 'center',
                                    width: '180px',
                                }}>
                                top center
                            </div>
                            <div
                                className="cmds-g-position-center-right"
                                style={{
                                    backgroundColor: 'lavenderblush',
                                    borderRadius: 'var(--cmds-docs-border-radius-round)',
                                    padding: 'var(--cmds-docs-spacing-16)',
                                    textAlign: 'center',
                                    width: '180px',
                                }}>
                                center right
                            </div>
                            <div
                                className="cmds-g-position-center-left"
                                style={{
                                    backgroundColor: 'lavender',
                                    borderRadius: 'var(--cmds-docs-border-radius-round)',
                                    padding: 'var(--cmds-docs-spacing-16)',
                                    textAlign: 'center',
                                    width: '180px',
                                }}>
                                center left
                            </div>
                        </div>
                    </Spacing>
                </LayoutExample>
                <HeadingWithLink component={<h2>Contained widths</h2>} id="contained-widths" />
                <Table>
                    <thead>
                        <Tr>
                            <Th width="35%">Class</Th>
                            <Th>Description</Th>
                        </Tr>
                    </thead>
                    <tbody>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-center</code>
                                </CopyButton>
                            </Td>
                            <Td>Centers a contained width layout wrapper.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-192</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 192px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-232</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 232px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-304</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 304px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-400</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 400px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-480</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 480px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-560</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 560px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-664</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 664px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-768</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 768px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-800</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 800px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-896</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 896px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-960</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 960px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-1200</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 1200px.</Td>
                        </Tr>
                        <Tr>
                            <Td>
                                <CopyButton style={{textAlign: 'left'}}>
                                    <code>cmds-g-layout-contain-1600</code>
                                </CopyButton>
                            </Td>
                            <Td>Applies a maximum width of 1600px.</Td>
                        </Tr>
                    </tbody>
                </Table>
            </div>
        </div>
    );
};

export {CSSLibrary};
