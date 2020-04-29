import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {WalkthroughIntroduction} from '../WalkthroughIntroduction';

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

            <Spacing top="medium" bottom="small">
                <h3>useState</h3>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useReducer</h3>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useEffect</h3>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useContext</h3>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useRef</h3>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useMemo</h3>
                <p>footnote with link to react docs</p>
            </Spacing>
        </React.Fragment>
    );
};

export {HooksInPractice};
