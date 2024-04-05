import React, {useEffect} from 'react';
import {Spacing} from '../../components/Spacing';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';

import {ToggleExample} from './TogglesCheckboxesExamples/ToggleExample';
import {CheckboxExample} from './TogglesCheckboxesExamples/CheckboxExample';

const TogglesCheckboxes = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Toggles vs. checkboxes`;
    }, []);

    return (
        <div>
            <PageHeading
                title="Toggles vs. checkboxes"
                introduction={
                    <p className="cmds-docs-styled-links">
                        <Link to="/components/toggle">Toggles</Link> and <Link to="/components/checkbox">checkboxes
                        </Link> are pieces of UI that have two states: “on” and “off”, but are used in different contexts.
                    </p>
                }
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Toggles</h2>}
                        id="toggles"
                    />
                    <p>
                        The appearance of a toggle provides affordance to the user that they can turn something on and
                        off with ease. It should be used for functions such as campaign settings or client settings.
                        Labels for toggles must be succinct.
                    </p>
                    <p>
                        Toggles are often used in areas that the user might visit frequently, such as settings pages.
                        {' '}<Link to="/components/checkbox">Checkboxes</Link> are more likely to be used in forms that
                        require user input and submission, like signup or feedback forms.
                    </p>
                    <p>
                        Examples of functions that toggles are used to turn on or off:
                    </p>
                    <ul>
                        <li>Switching between A/B campaign and regular campaign</li>
                        <li>Shortening and tracking links in SMS campaigns</li>
                        <li>Giving a Person in an Agency account access to everything</li>
                        <li>Giving a Person in an Agency account access to view reports, create campaigns, view or
                        add subscribers, etc.</li>
                    </ul>
                </div>
            </div>
            <Spacing top="24" bottom="16">
                <ToggleExample />
            </Spacing>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Checkboxes</h2>}
                        id="checkboxes"
                    />
                    <p>
                        Checkboxes are suitable in situations where the user needs to digest a lot of information. This
                        includes terms and conditions statements, legal statements, or areas where the user needs to
                        interact with the checkbox to confirm that they understand the scope of their actions.
                    </p>
                    <p>
                        Checkboxes are also used in forms that are submitted by the user, or that are part of a larger
                        process that involves user input, such as filling in a feedback form or importing HTML for a
                        campaign.
                    </p>
                    <p>
                        Examples:
                    </p>
                    <ul>
                        <li>A user is agreeing to the terms and conditions</li>
                        <li>A user would like to save their credit card details to their account</li>
                        <li>A user would like to remain logged into their account once they log in</li>
                        <li>A user understands that the action they just took will delete their list and all of its
                        subscribers, but won’t be deleted from any other lists those subscribers are on</li>
                    </ul>
                </div>
            </div>
            <Spacing top="24" bottom="16">
                <CheckboxExample />
            </Spacing>
        </div>
    );
};

export {TogglesCheckboxes};
