import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {WalkthroughIntroduction} from '../WalkthroughIntroduction';
import {Codeblock} from '@cmds/codeblock';
import {Highlight} from '../Highlight';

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
                <p>
                    State is data stored on a per-component basis. When we use useState we get two things: the value
                    stored and a setter. This setter sets the state asynchronously. This is for some performance
                    benefits (see the react docs for more detail). However this can cause some gotchas which we'll talk
                    about in a bit.
                </p>

                <Codeblock>
                    {`const [isLoading, setIsLoading] = useState(false);
    // isLoading <- current state
    // setIsLoading <- setter
    // useState(false) <- we are setting the intial value of isLoading to false
`}
                </Codeblock>

                <p>
                    We can also set the type of the state using <Highlight>{'<type>'}</Highlight> if the type of the
                    state is unclear
                </p>
                <Codeblock>{`const [firstName, setFirstName] = useState<string>(undefined);`}</Codeblock>
                <h4>Gotchas</h4>
                <p>async state problems in simultaneous promises</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useReducer</h3>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useEffect</h3>
                <p>Using useEffect with fetch</p>
                <p>Makeing changes based on chaging props or state</p>
                <p>What happens if a prop changes when you weren't expecting to</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useContext</h3>
                <p>User data and useContext</p>
                <p>Shared data and useContext. See tags and notifications</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useRef</h3>
                <p>some usecase here. I've seen it around but haven't had to use it yet</p>
                <p>TypeScript fun with useRef</p>
                <p>footnote with link to react docs</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>useMemo</h3>
                <p>Use case herey herey</p>
                <p>footnote with link to react docs</p>
            </Spacing>
        </React.Fragment>
    );
};

export {HooksInPractice};
