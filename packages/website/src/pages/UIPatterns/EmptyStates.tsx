import React, {useEffect} from 'react';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';
import {PlainBlankSlateExample} from './EmptyStatesExamples/PlainBlankSlateExample';
import {BlankSlateIllustrationExample} from './EmptyStatesExamples/BlankSlateIllustrationExample';
import {EmptyState} from './EmptyStatesExamples/EmptyState';
import {EmptyStateSingleLineText} from './EmptyStatesExamples/EmptyStateSingleLineText';

import {Illustration} from './EmptyStatesExamples/Illustration';

const EmptyStates = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Empty states`;
    }, []);
    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Empty states"
                introduction="Empty states are used to fill spaces when no content has been added yet, or is temporarily empty due to the nature of the feature."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Blank slate</h2>}
                        id="blank-slate"
                    />
                    <p>
                        The first time user experience for the feature of a product is often called a “blank slate”.
                        Our blank slates consist of a heading, a line of descriptive text, and two actions.
                        There should only be one blank slate on a page with a graphic accompanying the text.
                        The graphic should use the same illustrative style that exists elsewhere in the app.
                    </p>
                    <p>
                        The first action prompts the user to create something that will appear in this space, setting the expectation that
                        their content will be displayed in the empty space. If there is a second action, it will usually invite the user
                        to “learn more”.
                    </p>
                    <p>
                        The first action should be a primary button appearance, and the second action should be a link appearance.
                        The background can be white (matching the background of the app) with a border, or coloured a pale grey with no border.
                    </p>
                </div>
            </div>
            <BlankSlateIllustrationExample />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        If it is not a first time experience for the user, or we are choosing not to use the blank slate
                        to direct the user to a specific task, we display a simple message with one or two actions.
                        The message tells the user that there is currently nothing to show. The first action should
                        be a secondary button appearance.
                    </p>
                    <p>
                        There may be several blank slates like this on a single page, such as the account overview page.
                    </p>
                </div>
            </div>
            <PlainBlankSlateExample />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        In the email builder and insights, there are blank slate styles that we no longer use. The
                        email builder has graphics that point to interactive parts of the interface. Insights has a message in a dialog
                        on top of a non-interactive element that demonstrates what the UI might look like when populated.
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Empty state</h2>}
                        id="empty-state"
                    />
                    <p>
                        An empty state is used when there is no content to display, such as when a user has no draft campaigns.
                        It contains a simple message telling the user that there is nothing to show at the moment.
                        There are no graphics in the empty state.
                    </p>
                </div>
            </div>
            <Spacing bottom="24">
                <EmptyState />
            </Spacing>
            <EmptyStateSingleLineText />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        To show the user when there are no search results found, visit{' '}
                        <Link to="/ui-patterns/search#search-results">searching and filtering patterns</Link>.
                    </p>
                    <p>
                        Empty states are not synonymous with error states. These guidelines should not be used to communicate
                        to the user when something has gone wrong.
                        To correctly communicate an error to the user, visit <Link to="/ui-patterns/errors">error patterns</Link>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export {EmptyStates};
