import React, {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {PageHeading} from '../../../components/PageHeading';

const Helpers = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Typography';
    }, []);

    return (
        <div>
            <PageHeading
                title="Helpers"
                introduction={
                    <p className="cmds-docs-styled-links">
                        Helpers are custom components and utilities not managed by CMDS.
                    </p>
                }
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        The monolith application has many helper components and utilties within the srcfrontend
                        components and utils folders.
                    </p>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Layout helpers</h2>}
                        id="layout-helpers"
                    />
                    <p>The following helpers are to provide layout for your application or components.</p>
                    <ul>
                        <li>
                            CmHeader and header data combined can be found in{' '}
                            <code>/components/CampaignMonitorAppShell</code>. This is useful so you don't need to manage
                            the header context yourself.
                        </li>
                        <li>
                            Modal portal component can be found in <code>/components/ModalPortal</code>. It will help
                            with keeping the dialog isolated and help prevent overlapping components.
                        </li>
                        <li>
                            Focus task component can be found in <code>/components/FocusTask</code>. It helps people
                            create the <Link to="/ui-patterns/layout#focus-task-layout">Focus task layout</Link>.
                        </li>
                        <li>
                            Card layout component can be found in <code>/components/CardLayout</code>. It helps people
                            create the <Link to="/ui-patterns/layout#card-layout">Card layout</Link>.
                        </li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Component helpers</h2>}
                        id="component-helpers"
                    />
                    <p>The following helpers are components for reuseable pieces of UI.</p>
                    <ul>
                        <li>
                            Breadcrumbs based on the old style breadcrumbs can be found in{' '}
                            <code>/components/Breadcrumbs</code>.
                        </li>
                        <li>
                            Campaign monitor logo can be found in <code>/components/CmLogo</code>
                        </li>
                        <li>
                            Accordion component can be found in <code>/components/Accordion</code>. It is currently used
                            to show details of what could be deleted along with what you currently are trying to delete
                            and subject line recommendations.
                        </li>
                        <li>
                            Full page error can be found in <code>/components/ErrorFullPage</code>
                        </li>
                        <li>
                            Error boundary component can be found in <code>/components/ErrorBoundary</code>. It will
                            display a full page error if the error boundary is triggered.
                        </li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Utility helpers</h2>}
                        id="utility-helpers"
                    />
                    <p>
                        There are many utilities already built for reuseable functions, hooks, and logic. You can find
                        them in the <code>/utils</code> folder in <code>srcfrontend</code>.
                    </p>
                    <p>These utilities include, but are not limited to:</p>
                    <ul>
                        <li>dates</li>
                        <li>analytics</li>
                        <li>events</li>
                        <li>email address validation</li>
                        <li>focus</li>
                        <li>personalisation</li>
                        <li>tests</li>
                        <li>onSticky</li>
                        <li>query params</li>
                        <li>countdown</li>
                        <li>debounce</li>
                        <li>sms</li>
                        <li>campaigns</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export {Helpers};
