import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {Highlight} from '../../../components/Highlight';
import {OrderedList} from '../../../components/OrderedList';
import {Spacing} from '@cmds/spacing';
import tests from './tests.png';
import {WalkthroughNavigation} from '../../../components/WalkthroughNavigation';

const SetupFrontend = () => {

    useEffect(() => {
        document.title = 'CMDS Website | Set up your front-end';
    }, []);
    return (
        <div className="cmds-docs-styled-links cmds-docs-responsive-images">
            <PageHeading
                title="Set up the front-end"
                introduction="If you've never set up the monolith front-end, this section will give you what you need to get started. In this section we'll cover what you need to install to get your first build running."
            />

            <div className="cmds-docs-constrained-column">
                <Spacing bottom="medium">
                    <p>
                        Ensure you have up to date versions of the tools required to build the front-end. If you need to
                        update your node version, we recommend removing your node_modules folder to prevent strange
                        version mismatches between old and new versions of node.
                    </p>
                </Spacing>
                <Spacing between="medium">
                    <div>
                        <Spacing bottom="base">
                            <h2 className="cmds-docs-heading-size-large">
                                Step 1: Install the major project dependencies
                            </h2>
                        </Spacing>

                        <OrderedList>
                            <li>
                                <a href="https://nodejs.org/en/download/">Install node</a> as of this documentation the
                                current LTE version is <Highlight>12.16.0</Highlight>
                            </li>
                            <li>
                                <a href="https://classic.yarnpkg.com/en/docs/install">Install yarn</a> this is what
                                we'll be using to build everything with.
                            </li>
                            <li>
                                Use yarn to install <Highlight>Lerna</Highlight>. In the createsend.com directory run{' '}
                                <Highlight>yarn global add lerna</Highlight>
                            </li>
                            <li>
                                Run <Highlight>lerna bootstrap</Highlight> - this will ensure the new Eng prod front end
                                deployment set-up will have access to the same packages as the classic monolith.
                            </li>
                        </OrderedList>
                    </div>

                    <div>
                        <Spacing bottom="base" between="small">
                            <h2 className="cmds-docs-heading-size-large">Step 2: Verify your install worked</h2>
                            <p>
                                Ensure you've pulled the latest copy of master, make sure you're in createsend.com/app
                                then run yarn run build to see if it builds correctly.
                            </p>
                        </Spacing>
                        <img src={tests} alt="yarn run tests" />
                    </div>
                </Spacing>
                <WalkthroughNavigation
                    toTitle="Set up the local proxy"
                    to="/overview/local-proxy"
                    fromTitle="Get started"
                    from="/overview/getstarted"
                />
            </div>
        </div>
    );
};

export {SetupFrontend};
