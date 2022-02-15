import React from 'react';
import classNames from 'classnames';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';

interface PreviewBannerProps {
    state: any;
    onClose: () => void;
}

const PreviewBanner = ({state, onClose}: PreviewBannerProps) => {
    const {
        tableRow,
        isSticky,
        hasStickyOffset,
        hasStickyHeaderCover,
        isFavoriteEnabled,
        isSelectable,
    } = state;

    return (
        <Banner onClose={onClose}>
            <Spacing between="small">
                {tableRow === 'component' ? (
                    <React.Fragment>
                        <p>This example uses the <code>Tr</code> component.{' '}
                        {isSticky && <span>This table has a sticky header.</span>}{' '}
                        {hasStickyOffset && <span>It has an offset since we have some content above the table that we want to appear above the sticky header while scrolling.</span>}{' '}
                        {!hasStickyHeaderCover && <span>Usually, while scrolling, the checkboxes in a selectable table will be covered by the sticky header on the left, but in this case it is turned off.</span>}
                        </p>
                        {isFavoriteEnabled && <p>Unfilled stars should be visible at all times.</p>}
                        {(isSelectable && isFavoriteEnabled) && (
                            <React.Fragment>
                                <p>The hidden table header cell for the selectable checkbox needs to have a width of 0 so that the favorite star is flush with the left edge:</p>
                                <pre>&lt;Th width="0"&gt;&lt;span className="cmds-g-visuallyhidden"&gt;Select&lt;/span&gt;&lt;/Th&gt;</pre>
                            </React.Fragment>
                        )}
                        {(isSelectable || isFavoriteEnabled) && (
                            <React.Fragment>
                                <p>In both selectable tables and favoritable tables, the table header for the first cell after the checkbox header cell (e.g. Campaign name) must have a <code>cellspacing="none"</code> to ensure it is flush with the table edge on the left.</p>
                                <pre>&lt;Th textAlign="left" cellSpacing="none"&gt;Campaign&lt;/Th&gt;</pre>
                                <p>This can also be done at the <code>Table</code> component level with <code>cellspacing="none"</code> but it will apply across all headers and cells.</p>
                            </React.Fragment>
                        )}
                        {isSelectable &&
                            <React.Fragment>
                                <p>Behaviour for this table:</p>
                                <ul className="c-list">
                                    <li>The checkbox appears when you hover the row.</li>
                                </ul>
                                <p>When you click at least one checkbox:</p>
                                <ul className="c-list">
                                    <li>The checkbox will be ticked.</li>
                                    <li>The checkbox will always be visible.</li>
                                    <li>All other checkboxes become visible.</li>
                                    <li>The checked row will be highlighted.</li>
                                    <li>The Overflow menu in the checked row will be hidden.</li>
                                    <li>All other Overflow menus are hidden.</li>
                                </ul>
                                <p>When you click the toggle button:</p>
                                <ul className="c-list">
                                    <li>If nothing is selected, select all.</li>
                                    <li>If one is selected, select all.</li>
                                    <li>If 2 or more are selected, deselect all.</li>
                                    <li>If everything is selected, deselect all.</li>
                                </ul>
                            </React.Fragment>
                        }
                    </React.Fragment>
                ) : (
                    <React.Fragment>
                        <p>This example uses the <code>tr</code> HTML element for table rows. These features are not available and will only be available in the <code>Tr</code> component:</p>
                        <ul className="c-list">
                            <li>selectable rows</li>
                            <li>favoritable rows</li>
                            <li>overflow menu actions (unless you do it manually)</li>
                            <li>showing overflow menu on hover</li>
                            <li>custom actions on hover</li>
                        </ul>
                    </React.Fragment>
                )}
            </Spacing>
        </Banner>
    );
}

export {PreviewBanner};