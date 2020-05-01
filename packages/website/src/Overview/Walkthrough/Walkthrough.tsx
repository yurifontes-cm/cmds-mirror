import React, {useRef} from 'react';
import {Link, Switch, Route} from 'react-router-dom';
import {ScrollToTop} from '~components/ScrollToTop';
import {Spacing} from '@cmds/spacing';

import {WalkthroughTypography} from './WalkthroughTypography';
import {WalkthroughNavigation} from './WalkthroughNavigation';
import {WalkthroughHome} from './WalkthroughHome';

import {SetupMonolith} from './SetupMonolith/SetupMonolith';
import {CreateMonolithApp} from './CreateMonolithApp/CreateMonolithApp';
import {LocalProxy} from './LocalProxy/LocalProxy';
import {BuildingWithCMDS} from './BuildingWithCMDS/BuildingWithCMDS';
import {UsingPreviewApp} from './UsingPreviewApp/UsingPreviewApp';
import {BasicReact} from './BasicReact/BasicReact';
import {HooksInPractice} from './HooksInPractice/HooksInPractice';
import {BuildACMApp} from './BuildACMApp/BuildACMApp';

const Walkthrough = ({routeProps}) => {
    const containerRef = useRef(null);

    return (
        <React.Fragment>
            <ScrollToTop target={containerRef.current} />
            <div className="c-content" ref={containerRef}>
                <Switch>
                    <Route path="/walkthrough/getting-started">
                        <WalkthroughTypography>
                            <WalkthroughHome />
                        </WalkthroughTypography>
                    </Route>
                    <Route path="/walkthrough/install-monolith-frontend">
                        <WalkthroughTypography>
                            <SetupMonolith />
                        </WalkthroughTypography>

                        <Spacing top="large">
                            <WalkthroughNavigation
                                from="/walkthrough/getting-started"
                                fromTitle="Getting started"
                                to="/walkthrough/setup-local-proxy"
                                toTitle="Setup the local proxy"
                            />
                        </Spacing>
                    </Route>

                    <Route path="/walkthrough/setup-local-proxy">
                        <WalkthroughTypography>
                            <LocalProxy />
                        </WalkthroughTypography>

                        <Spacing top="large">
                            <WalkthroughNavigation
                                from="/walkthrough/install-monolith-frontend"
                                fromTitle="Setup the monolith"
                                to="/walkthrough/create-app"
                                toTitle="Create a monolith app"
                            />
                        </Spacing>
                    </Route>

                    <Route path="/walkthrough/create-app">
                        <WalkthroughTypography>
                            <CreateMonolithApp />
                        </WalkthroughTypography>

                        <Spacing top="large">
                            <WalkthroughNavigation
                                from="/walkthrough/setup-local-proxy"
                                fromTitle="Setup the local proxy"
                                to="/walkthrough/getting-started"
                                toTitle="Getting started"
                            />
                        </Spacing>
                    </Route>

                    <Route path="/walkthrough/building-an-app-with-cmds">
                        <WalkthroughTypography>
                            <BuildingWithCMDS />
                        </WalkthroughTypography>

                        <Spacing top="large">
                            <WalkthroughNavigation
                                to="/walkthrough/using-preview-app"
                                toTitle="Using the preview app"
                                from="/walkthrough/create-app"
                                fromTitle="Create a monolith app"
                            />
                        </Spacing>
                    </Route>

                    <Route path="/walkthrough/using-preview-app">
                        <WalkthroughTypography>
                            <UsingPreviewApp />
                        </WalkthroughTypography>

                        <Spacing top="large">
                            <WalkthroughNavigation
                                to="/walkthrough/basic-react"
                                toTitle="Basic React"
                                from="/walkthrough/building-an-app-with-cmds"
                                fromTitle="Building an app with CMDS"
                            />
                        </Spacing>
                    </Route>

                    <Route path="/walkthrough/basic-react">
                        <WalkthroughTypography>
                            <BasicReact />
                        </WalkthroughTypography>

                        <Spacing top="large">
                            <WalkthroughNavigation
                                to="/walkthrough/hooks-in-practice"
                                toTitle="Hooks in Practice"
                                from="/walkthrough/using-preview-app"
                                fromTitle="Using the Preview App"
                            />
                        </Spacing>
                    </Route>
                    <Route path="/walkthrough/hooks-in-practice">
                        <WalkthroughTypography>
                            <HooksInPractice />
                        </WalkthroughTypography>

                        <Spacing top="large">
                            <WalkthroughNavigation
                                to="/walkthrough/getting-started"
                                toTitle="Getting Started"
                                from="/walkthrough/basic-react"
                                fromTitle="Basic"
                            />
                        </Spacing>
                    </Route>
                    <Route path="/walkthrough/building-cm-app">
                        <WalkthroughTypography>
                            <BuildACMApp />
                        </WalkthroughTypography>

                        <Spacing top="large">
                            <WalkthroughNavigation
                                to="/walkthrough/getting-started"
                                toTitle="Getting Started"
                                from="/walkthrough/basic-react"
                                fromTitle="Basic"
                            />
                        </Spacing>
                    </Route>
                </Switch>
            </div>
        </React.Fragment>
    );
};

export default Walkthrough;

/**
 * to="/walkthrough/building-an-app-with-cmds"
                            toTitle="Building your first app with CMDS"
 */
