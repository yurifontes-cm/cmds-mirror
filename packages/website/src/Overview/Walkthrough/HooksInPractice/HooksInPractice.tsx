import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Tabs, Tab} from '@cmds/tabs';
import {WalkthroughIntroduction} from '../WalkthroughIntroduction';

import {StateHelp} from './StateHelp';
import {ReducerHelp} from './ReducerHelp';
import {EffectHelp} from './EffectHelp';

const HooksInPractice = () => {
    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Hooks in Practice">
                Hooks, we're using them. Here is a handy guide using the various hooks.
            </WalkthroughIntroduction>

            <Spacing top="small" bottom="small">
                <Banner appearance="caution" heading="Work in progress">
                    This article is currently being worked on please ignore or use at your own risk.
                </Banner>
            </Spacing>

            <p>
                React Hooks are tools React provides to help manage state and behaviour in your javascript application.
                This part of the guide will help you use Hooks within your applications, as well as take you through
                some of the gotchas that you can run into.
            </p>
            <Tabs id="tabs-1" label="Hooks" appearance="dark">
                <Tab id="tab-1" title="useState">
                    <StateHelp />
                </Tab>
                <Tab id="tab-2" title="useReducer">
                    <ReducerHelp />
                </Tab>
                <Tab id="tab-3" title="useEffect">
                    <EffectHelp />
                </Tab>
                <Tab id="tab-4" title="useContext">
                    <h3>useContext</h3>
                    <p>User data and useContext</p>
                    <p>Shared data and useContext. See tags and notifications</p>
                    <p>footnote with link to react docs</p>
                </Tab>

                <Tab id="tab-5" title="useRef">
                    <h3>useRef</h3>
                    <p>some usecase here. I've seen it around but haven't had to use it yet</p>
                    <p>TypeScript fun with useRef</p>
                    <p>footnote with link to react docs</p>
                </Tab>
                <Tab id="tab-6" title="useMemo">
                    <h3>useMemo</h3>
                    <p>Use case herey herey</p>
                    <p>footnote with link to react docs</p>
                </Tab>
            </Tabs>
        </React.Fragment>
    );
};

export {HooksInPractice};
