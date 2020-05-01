import React, {useEffect} from 'react';
import {WalkthroughIntroduction} from './WalkthroughIntroduction';
import {Highlight} from './Highlight';
import {Spacing} from '@cmds/spacing';
import {Link} from 'react-router-dom';

const WalkthroughHome = () => {
    useEffect(() => {
        document.title = `Getting started | CMDS Website`;
    }, []);

    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Getting started">
                In this guide we will walk you through building an application with CMDS from scratch, including all of
                the necessary steps in the monolith to get started with the front-end.
            </WalkthroughIntroduction>

            <p>
                CMDS serves to facilitate product teams in building UI, by providing installable packages for individual
                components, guidelines for copy, and standards for color, typography, and other aspects of design. Every
                component is built to HTML/CSS and JavaScript crew standards.
            </p>

            <Spacing top="medium" bottom="small">
                <h2>A guide to building front-end at Campaign Monitor</h2>
            </Spacing>

            <Spacing left="base">
                <ul>
                    <li>
                        <Link to="/walkthrough/install-monolith-frontend/">Set up monolith front-end</Link>
                    </li>
                    <li>
                        <Link to="/walkthrough/setup-local-proxy/">Set up the local proxy</Link>
                    </li>
                    <li>
                        <Link to="/walkthrough/create-app/">Create a monolith app</Link>
                    </li>
                    {/* <li>
                        <Link to="/walkthrough/building-an-app-with-cmds/">Building your first app with CMDS</Link>
                    </li> */}
                    <li>
                        <Link to="/walkthrough/building-cm-app/">Choose your own adventure CM App (WIP)</Link>
                    </li>
                </ul>
            </Spacing>

            <Spacing>
                <h2 className="doc-h2">Need more help?</h2>
                <h3 className="doc-h3">Stay informed</h3>
                <p>
                    The <a href="/#/status/">Component status</a> page contains an overview of all CMDS components and
                    their current versions.
                </p>
                <p>
                    We post regular updates in the <strong>#ui-cm</strong> channel in Slack. We’re also opening to
                    receiving questions, suggestions, or if you need any help!
                </p>
                <h3 className="doc-h3">CSS Guide</h3>
                <p>
                    We have a <a href="https://cssguide.campmon.com/#/">CSS Guide</a> to explain basic CSS concepts like
                    positioning and specificity. If there are any suggestions you have for adding to the guide, let us
                    know! The guide is separate from CMDS – it’s specifically for CSS concepts that can help you when it
                    comes to building UI.
                </p>
                <h3 className="doc-h3">Other helpful resources</h3>
                <p>
                    We highly recommend{' '}
                    <a href="https://developer.mozilla.org/en-US/">MDN for HTML and CSS documentation</a>, and the{' '}
                    <a href="https://reactjs.org/docs/getting-started.html">React JS docs</a> for getting familiar with
                    React.
                </p>
            </Spacing>
        </React.Fragment>
    );
};

export {WalkthroughHome};
