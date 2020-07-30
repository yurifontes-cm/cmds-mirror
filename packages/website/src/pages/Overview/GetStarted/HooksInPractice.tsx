import React, {useEffect, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Tabs, Tab} from '@cmds/tabs';

import {StateHelp} from './StateHelp';
import {ReducerHelp} from './ReducerHelp';
import {EffectHelp} from './EffectHelp';
import {ContextHelp} from './ContextHelp';

import {PageHeading} from '../../../components/PageHeading';
import {Highlight} from '../../../components/Highlight';
import {Link} from 'react-router-dom';
import {WalkthroughNavigation} from '../../../components/WalkthroughNavigation';

const HooksInPractice = () => {
    useEffect(() => {
        document.title = `CMDS Website | Hooks in practice`;
    }, []);
    return (
        <div className="cmds-docs-styled-links cmds-docs-responsive-images cmds-docs-constrained-column">
            <PageHeading
                title="Hooks in Practice"
                introduction="Hooks, we're using them. Here is a handy guide using the various hooks."
            />
            <Spacing bottom="large">
                <div className="cmds-docs-typography">
                    <p>
                        React Hooks are tools React provides to help manage state and behaviour in your javascript
                        application. This part of the guide will help you use Hooks within your applications, as well as
                        take you through some of the gotchas that you can run into.
                    </p>

                    <p>
                        The <a href="https://reactjs.org/docs/hooks-intro.html">React docs</a> for hooks (and the React
                        docs in general) are a really good place to start with hooks. Another nice reference document is
                        this <a href="https://devhints.io/react">cheatsheet</a>. The documentation below will mostly
                        focus on using hooks in the CM context with TypeScript.
                    </p>
                </div>
            </Spacing>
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
                    <ContextHelp />
                </Tab>
                {/*
                <Tab id="tab-5" title="useRef">
                    <p>Work in Progress</p>
                </Tab>
                <Tab id="tab-6" title="useMemo">
                    <p>Work in Progress</p>
                </Tab>
                <Tab id="tab-7" title="Other Gotchas">
                    <p>Work in Progress</p>
                </Tab> */}
            </Tabs>
        </div>
    );
};

export {HooksInPractice};
