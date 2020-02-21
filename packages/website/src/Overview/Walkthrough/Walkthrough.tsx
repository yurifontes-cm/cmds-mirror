import React, {useRef} from 'react';
import {Link, Switch, Route} from 'react-router-dom';
import {Spacing} from '@cmds/spacing';
import {SetupMonolith} from './SetupMonolith';
import {CreateMonolithApp} from './CreateMonolithApp';
import {LocalProxy} from './LocalProxy';
import {WalkthroughTypography} from './WalkthroughTypography';
import {WalkthroughNavigation} from './WalkthroughNavigation';
import {BuildingWithCMDS} from './BuildingWithCMDS';
import {WalkthroughHome} from './WalkthroughHome';
import {ScrollToTop} from '~components/ScrollToTop';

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

                        <Spacing topSize="large">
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

                        <Spacing topSize="large">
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

                        <Spacing topSize="large">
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

                        <Spacing topSize="large">
                            <WalkthroughNavigation
                                to="/walkthrough/using-preview-app"
                                toTitle="Using the preview app"
                                from="/walkthrough/create-app"
                                fromTitle="Create a monolith app"
                            />
                        </Spacing>
                    </Route>
                </Switch>
            </div>
        </React.Fragment>
    );
};

export {Walkthrough};

/**
 * to="/walkthrough/building-an-app-with-cmds"
                            toTitle="Building your first app with CMDS"
 */