import React, {useEffect} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';

const PrivateLabelling = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Private labelling`;
    }, []);
    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Private labelling"
                introduction="Guidelines for considering private labelling"
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Private labelling in the Campaign Monitor product is what gives users the ability to customise
                        aspects of the product with their own branding and logos, allowing them to reap the benefits of an
                        email service provider without having to build one. There are some things to consider in these scenarios
                        when designing for the product experience.
                    </p>
                    <p>
                        Private labelling is also called “white labelling” but is referred to as private labelling in this document
                        as an effort to be more inclusive.
                    </p>
                    <p>
                        If a new feature is being built for all customers, these guidelines are important to help consider all
                        permutations that are shown to different users.
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Text and copy</h2>}
                        id="text"
                    />
                    <p>For private labelled users, <strong>do not</strong> mention:</p>
                    <ul>
                        <li>“Campaign Monitor” or “Marigold”.</li>
                        <li>Other features that are only available to Campaign Monitor customers.</li>
                        <li>Features that are not available to certain customers. For example, automation is not available
                        to all customers, so mentioning “automation” on the campaigns page might break private labelling
                        for customers whose clients do not have access to automation.</li>
                    </ul>
                    <HeadingWithLink
                        component={<h3 className="cmds-docs-heading-size-small">Support and help documentation</h3>}
                        id="support"
                    />
                    <p>
                        When a user has the option to contact support, they should only be directed to Campaign Monitor support if
                        they are a Campaign Monitor customer.
                    </p>
                    <p>
                        Help documentation links must be generic (linking to “createsend”) and not link to the Campaign Monitor help docs.
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Colours</h2>}
                        id="colours"
                    />
                    <p>
                        Colours are neutral and should not have any Campaign Monitor branded colours. For example, the
                        primary colour of buttons has always been green. It should not be purple like the Campaign Monitor marketing site,
                        and should not be the Marigold evergreen or poppy red colours.
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Logos and illustrations</h2>}
                        id="logos"
                    />
                    <p>We only show the customer logo (if supplied), not the Campaign Monitor logo or the Marigold logo.</p>
                    <p>Where illustrations are shown, they should use neutral colours in agency mode.</p>
                </div>
            </div>
        </div>
    );
};

export {PrivateLabelling};
