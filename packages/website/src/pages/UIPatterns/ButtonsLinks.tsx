import React, {useEffect} from 'react';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';

import {ButtonAsLinkExample} from './ButtonsLinksExamples/ButtonAsLinkExample';
import {MultiActionExample} from './ButtonsLinksExamples/MultiActionExample';
import {PageLinkExample} from './ButtonsLinksExamples/PageLinkExample';
import {LinkStyleHoverExample} from './ButtonsLinksExamples/LinkStyleHoverExample';
import {SecondaryLinkExample} from './ButtonsLinksExamples/SecondaryLinkExample';
import {DestructiveLinkExample} from './ButtonsLinksExamples/DestructiveLinkExample';

const ButtonsLinks = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Buttons and links`;
    }, []);

    return (
        <div>
            <PageHeading
                title="Buttons and links"
                introduction={
                    <p>
                        Buttons and links are interactive elements that allow the user to take some kind of action, but
                        they each serve a different purpose.
                    </p>
                }
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Buttons</h2>}
                        id="buttons"
                    />
                    <HeadingWithLink component={<h3>One primary button per page</h3>} id="one-primary-button" />
                    <p>
                        Buttons are used as a call to action (CTA), an action, or to submit a form. There should only be
                        one primary appearance button per page, and this should indicate the main action associated with
                        the page.
                    </p>
                    <p>
                        The primary action of the page is placed at the top right of the page. It will be inline with
                        the title on sidebar layout pages, and the right most button in focus layout pages. See{' '}
                        <Link to="/ui-patterns/layout">layout patterns</Link> for examples.
                    </p>
                    <p>
                        If there are multiple actions on the page, non-primary actions should have a secondary
                        appearance. It can be possible for a page to not have any primary actions if:
                    </p>
                    <ul>
                        <li>
                            The user needs to make a choice in order to proceed to the next step or to load another
                            page.
                        </li>
                        <li>There are many actions the user can take, but no clear primary action for the page.</li>
                        <li>The primary action is disabled until the user inputs data.</li>
                    </ul>
                    <HeadingWithLink
                        component={<h3>Multiple primary buttons on a page</h3>}
                        id="multiple-primary-buttons"
                    />
                    <p>
                        In some situations, multiple primary buttons are used if they are associated with a primary
                        action but have the same level of importance or require the user to make a choice:
                    </p>
                    <ul>
                        <li>
                            In the campaign creation checklist, multiple primary buttons show for “Add subject”, “Select
                            recipients”, and “Design email” when the steps are not completed, since the user must
                            interact with and fill in all of this data.
                        </li>
                        <li>
                            When choosing a plan, “Choose this plan” is shown as a primary button under each plan as the
                            user is invited to make a choice. (In other scenarios, making a choice can use the{' '}
                            <Link to="/components/choice">Choice</Link> component where a greater area is able to be
                            clicked.)
                        </li>
                    </ul>
                    {/*<HeadingWithLink
                        component={<h3>Buttons and React router</h3>}
                        id="react-router"
                    />
                    <p>
                        In some cases, a button is needed to trigger a certain action, such as triggering a dialog
                        on the same page. However, regardless of technical approach, the these user experience rules
                        still apply. If text triggering a dialog is <strong>not</strong> the primary action of the
                        page, then it should visually look like a link. A button can have the appearance of a link
                        through the <a href="/#/components/button/">Button</a> component.
                    </p>
                    <Spacing top="24" bottom="16">
                        <ButtonAsLinkExample />
                    </Spacing>*/}
                    <HeadingWithLink component={<h3>Multi-action buttons</h3>} id="buttons-multi-action" />
                    <p>
                        Multi-action buttons open a menu of further actions when clicked. We use the{' '}
                        <Link to="/components/overflow-menu">OverflowMenu</Link> component for this purpose. The menu can
                        appear on its own or next to another button. Regardless of the style of that button, the
                        multi-action button should always have a secondary button appearance.
                    </p>
                    <Spacing top="24" bottom="16">
                        <MultiActionExample />
                    </Spacing>
                    <HeadingWithLink component={<h2 className="cmds-docs-heading-size-large">Links</h2>} id="links" />
                    <p>
                        Links take a user to another part of the same page, or a new page, without any form data being
                        submitted. This is usually seen with a change in the URL or its parameters.
                    </p>
                    <p>We currently have two styles of links:</p>
                    <ul>
                        <li>Primary: a semi-prominent blue colour</li>
                        <li>Secondary: inherits the colour of body text</li>
                    </ul>
                    <HeadingWithLink component={<h3>Page links: Primary link appearance</h3>} id="primary-link" />
                    <p>Links in a page should be in the primary link colour.</p>
                    <Spacing top="24" bottom="16">
                        <PageLinkExample />
                    </Spacing>
                    <p>
                        Along with text, full areas of a page can be a link to another page. An example of this is on
                        the Overview page or when navigating list view of existing Campaigns. These links should inherit
                        the body text colour, and change to the primary link colour when the actionable area is hovered.
                    </p>
                </div>
            </div>
            <div>
                <Spacing top="24" bottom="16">
                    <LinkStyleHoverExample />
                </Spacing>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h3>Links alongside buttons: Secondary link appearance</h3>}
                        id="secondary-link"
                    />
                    <p>
                        When there is a button that completes an action, there can be text alongside it that negates the
                        action. For example, a button with the text and action “Save”, and text to “cancel”. The
                        negating action should always appear like a link, and inherit the body text colour.
                    </p>
                    <Spacing top="24" bottom="16">
                        <SecondaryLinkExample />
                    </Spacing>
                    <HeadingWithLink component={<h3>Destructive style links</h3>} id="destructive-link" />
                    <p>
                        Destructive style links should be used sparingly to avoid alarming the user. They are only used
                        in contexts where the user is about to make an irreversible action, for example, deleting a
                        saved credit card or closing their account.
                    </p>
                    <p>
                        Please note that we never use red buttons or buttons that are styled in the same colour as the
                        destructive link. The pattern we follow is that the action is a destructive style link, then the
                        user is asked to confirm their decision using a primary appearance button (or a secondary link
                        to cancel or go back).
                    </p>
                    <Spacing top="24" bottom="16">
                        <DestructiveLinkExample />
                    </Spacing>
                </div>
            </div>
        </div>
    );
};

export {ButtonsLinks};
