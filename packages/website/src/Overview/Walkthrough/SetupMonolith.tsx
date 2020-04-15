import React, {useEffect} from 'react';
import {Spacing} from '@cmds/spacing';
import {Highlight} from './Highlight';
import yarnruntest from './yarnruntest.png';
import {WalkthroughIntroduction} from './WalkthroughIntroduction';

const CURRENT_NODE_VERSION = '12.16.0';

const SetupMonolith = () => {
    useEffect(() => {
        document.title = `Set up monolith front-end | CMDS Website`;
    }, []);

    return (
        <React.Fragment>

            <WalkthroughIntroduction heading="Set up monolith front-end">
                If you've never set up the monolith front-end, this section will give you what you need to get started.
                In this section we'll cover what you need to install to get your first build running.
            </WalkthroughIntroduction>

            <p>
                Ensure you have up to date versions of the tools required to build the front-end. If you need to update
                your node version, we recommend removing your <Highlight>node_modules</Highlight> folder to prevent
                strange version mismatches between old and new versions of node.
            </p>

            <Spacing top="medium" bottom="small">
                <h3>Step1: Install the major project dependencies</h3>
            </Spacing>

            <Spacing left="base">
                <ol>
                    <li>
                        <a href="https://nodejs.org/en/download/">Install node</a> as of this documentation the current
                        LTE version is <Highlight>{CURRENT_NODE_VERSION}</Highlight>
                    </li>
                    <li>
                        <a href="https://classic.yarnpkg.com/en/docs/install">Install yarn</a> this is what we'll be
                        using to build everything with.
                    </li>
                    <li>
                        Ensure you're in <Highlight>/createsend.com/app</Highlight>, then type{' '}
                        <Highlight>yarn</Highlight> - this will install dependencies, if its your first time it'll take
                        a few minutes.
                    </li>
                </ol>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>Step 2: Verify your install worked</h3>
            </Spacing>
            <p>
                Ensure you've pulled the latest copy of master, run <Highlight>yarn run build</Highlight> to see if it
                builds correctly.
            </p>
            <img className="c-walkthrough-image" src={yarnruntest} alt="Yarn run build" />
        </React.Fragment>
    );
}

export {SetupMonolith};