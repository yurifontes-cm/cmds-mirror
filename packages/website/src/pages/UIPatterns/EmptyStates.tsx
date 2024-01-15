import React, {useEffect} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';

// import './EmptyStates.scss';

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
                    <h3>First time user experience</h3>
                    <p>
                        The first time user experience for the feature of a product is often called a “blank slate”. There are two main styles
                        of the blank slate in Campaign Monitor.
                    </p>
                    <h4>Older style</h4>
                    <p>
                        The first, older style is used in the email builder and insights. The
                        email builder has graphics that point to interactive parts of the interface. Insights has a message in a dialog
                        on top of a non-interactive element that demonstrates what the UI might look like when populated.
                    </p>
                    <p>
                        We currently do not use this style when creating new blank slates.
                    </p>
                    <h4>Newer style</h4>
                    <p>
                        Our current style is a simple message with one or two actions.
                        The message tells the user that there is currently nothing to show.
                    </p>
                    <p>
                        The first action prompts the user to create something that will appear in this space, setting the expectation that
                        their content will be displayed in the empty space. If there is a second action, it will usually invite the user
                        to “learn more”.
                    </p>
                    <p>
                        Occasionally, a graphic accompanies the text. This should be placed above the text and should use the same illustrative
                        style that exists elsewhere in the app.
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Empty state</h2>}
                        id="empty-state"
                    />
                    <HeadingWithLink
                        component={<h3>No content to display</h3>}
                        id="empty-state-no-content"
                    />
                    <p>
                        An empty state is used when there is no content to display, such as when a user has no draft campaigns.
                        It contains a simple message telling the user that there is nothing to show at the moment.
                    </p>
                    <HeadingWithLink
                        component={<h3>Search results</h3>}
                        id="empty-state-search"
                    />
                    <p>
                        When there are no results to return for a user’s search, we use an empty state with a heading and brief copy.
                        The heading tells the user that their search returned no results, and the copy underneath suggests trying other search terms.
                    </p>
                    <p>
                        There are no graphics in the empty state.
                    </p>
                    <p>
                        Empty states are not synonymous with error states. These guidelines should not be used to communicate
                        to the user when something has gone wrong.
                        To correctly communicate an error to the user, visit <a href="/#/ui-patterns/errors">error patterns</a>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export {EmptyStates};
