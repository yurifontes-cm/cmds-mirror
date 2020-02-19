import React from 'react';
import {Link, Switch, Route} from 'react-router-dom';
import {Spacing} from '@cmds/spacing';
import {SetupMonolith} from './SetupMonolith';
import {CreateMonolithApp} from './CreateMonolithApp';
import {LocalProxy} from './LocalProxy';
import {WalkthroughTypography} from './WalkthroughTypography';
import {WalkthroughNavigation} from './WalkthroughNavigation';
import {BuildingWithCMDS} from './BuildingWithCMDS';

const Walkthrough = ({routeProps}) => {

    console.log('routeprops', routeProps);

    return (
        <div className="c-content">
            <Switch>
                <Route path="/walkthrough/contents">
                    <Spacing outsideSize="xx-large">
                        <Spacing childrenSize="base">
                            <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                                <div className="cmds-grid__item">
                                    <h1 className="doc-h1">Walkthrough</h1>
                                </div>
                            </div>
                            <p className="doc-shortdesc">Build an app with CMDS.</p>
                            <Link to="/walkthrough/install-monolith-frontend">Install</Link>
                        </Spacing>
                    </Spacing>
                </Route>
                <Route path="/walkthrough/install-monolith-frontend">
                    <WalkthroughTypography>
                        <SetupMonolith />
                    </WalkthroughTypography>

                    <Spacing topSize="large">
                        <WalkthroughNavigation
                            from="/walkthrough"
                            fromTitle="Walkthrough"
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
                            to="/walkthrough/building-an-app-with-cmds"
                            toTitle="Building your first app with CMDS"
                            from="/walkthrough/setup-local-proxy"
                            fromTitle="Setup the local proxy"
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

                <Route path="/walkthrough/using-preview-app">
                    <WalkthroughTypography>
                        <h2>Using the preview app</h2>
                    </WalkthroughTypography>
                    <Spacing topSize="large">
                        <WalkthroughNavigation
                            to="/walkthrough/adding-cmds-component"
                            toTitle="Adding a CMDS component"
                            from="/walkthrough/running-the-tests"
                            fromTitle="Running the tests"
                        />
                    </Spacing>
                </Route>

                <Route path="/walkthrough/adding-cmds-component">
                    <WalkthroughTypography>
                        <h2>Using the preview app</h2>
                    </WalkthroughTypography>
                    <Spacing topSize="large">
                        <WalkthroughNavigation
                            to="/walkthrough/adding-cmds-component"
                            toTitle="Adding a CMDS component"
                            from="/walkthrough/running-the-tests"
                            fromTitle="Running the tests"
                        />
                    </Spacing>
                </Route>

                <Route path="/walkthrough/using-cmds-variables">
                    <h2>Using CMDS variables</h2>
                </Route>

                <Route path="/walkthrough/layout-concepts">
                    <h2>Layout concepts</h2>
                </Route>
            </Switch>
        </div>
    );
};

export {Walkthrough};
