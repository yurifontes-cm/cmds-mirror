import React, {useEffect, useState} from 'react';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';
import {MainExample} from './SearchAndFilterExamples/MainExample';
import {InputExample} from './SearchAndFilterExamples/InputExample';
import {InlineDialogExample} from './SearchAndFilterExamples/InlineDialogExample';
import {LozengeExample} from './SearchAndFilterExamples/LozengeExample';
import {NoResultExample} from './SearchAndFilterExamples/NoResultExample';

import {SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';

const SearchAndFilter = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Searching and filtering`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Searching and filtering"
                introduction="Search and filter functionality should assist the end user in locating the information they are looking for."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        The <a href={IS_PUBLIC ? '/foundation/#/components/input/examples?component=search-input' : '/#/components/input/examples?component=search-input'}>SearchInput</a> and{' '}
                        <a href={IS_PUBLIC ? '/foundation/#/components/button/examples?viewCategory=filterButton' : '/#/components/button/examples?viewCategory=filterButton'}>FilterButton</a> are existing components with foundational behaviour, and support search and filtering patterns. Search and filter UI generally appears <Link to="/ui-patterns/tables/">above a table</Link>.
                    </p>
                </div>
            </div>
            <Spacing top="32" bottom="16">
                <MainExample />
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Searching data</h2>}
                        id="searching"
                    />
                    <h3>Input</h3>
                    <p>The input should contain a placeholder with at least the text “Search”, or also explicitly the information that is being searched, for example “Search lists” or “Search automations”.</p>
                    <p>In its empty state, the input should have a search icon on the right. Once the input is interacted with and is no longer empty, the search icon should change to a button with a cross icon. Pressing this button clears the search field and resets the search results. Pressing <kbd>Escape</kbd> performs the same action, however the input should remain focused.</p>
                </div>
            </div>
            <Spacing top="32" bottom="16">
                <InputExample />
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <h3>Search behaviour</h3>
                    <ul>
                        <li>Search should return results in real time; i.e. as the user types in the input, <strong>or</strong> return results when the <kbd>Enter</kbd> key is pressed</li>
                        <li>While results are being loaded, a <Link to="/components/spinner/">Spinner</Link> should be used for visual feedback</li>
                    </ul>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Filtering data</h2>}
                        id="filtering"
                    />
                    <p>Filtering is used to narrow down a search by criteria such as category or tag. This criteria can appear in a <Link to="/component/select/">Select</Link> or an <Link to="/components/inline-dialog/">InlineDialog</Link>.</p>
                    <p>Filtering should always update results in real time.</p>
                    <HeadingWithLink
                        component={<h3>Inline dialog usage</h3>}
                        id="filtering"
                    />
                    <p>The inline dialog usually contains a list of options that the user can select to filter by, in the form of <Link to="/components/choice">radio type Choices</Link>. Some guidelines for using the inline dialog for filtering include:</p>
                    <ul>
                        <li>The FilterButton should be used as a trigger for the inline dialog, as it handles the display of an icon and a button to allow filter terms to be cleared</li>
                        <li>The inline dialog should focus immediately after clicking the FilterButton trigger</li>
                        <li>The inline dialog should remain open when the user is interacting with its contents</li>
                        <li>The FilterButton trigger text, and the search results, should update in real time as the user selects options from inside the dialog</li>
                        <li>The clear button should reset the FilterButton to its original text, and update the search results, but the FilterButton should remain focused</li>
                    </ul>
                </div>
            </div>
            <Spacing top="32" bottom="16">
                <InlineDialogExample />
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Search results</h2>}
                        id="search-results"
                    />
                    <ul>
                        <li>A <Link to="/components/lozenge/">Lozenge</Link> with the copy “[number] results found” should be displayed under the search input and above the results</li>
                        <li>Where possible, appearances of the search term should be highlighted in the results</li>
                        <li>If there are no results, a message (with a similar appearance to the <a href={IS_PUBLIC ? '/foundation/#/ui-patterns/tables#empty-states' : '/#/ui-patterns/tables#empty-states'}>Table empty state pattern</a>) should be displayed encouraging the user to try different search terms</li>
                    </ul>
                    <h3>Search results found</h3>
                </div>
            </div>
            <Spacing top="0" bottom="16">
                <LozengeExample />
                <div className="cmds-docs-constrained-column">
                    <div className="cmds-docs-typography">
                        <h3>No results</h3>
                    </div>
                </div>
                <Spacing top="0" bottom="16">
                    <NoResultExample />
                </Spacing>
            </Spacing>
        </div>
    );
};

export {SearchAndFilter};
