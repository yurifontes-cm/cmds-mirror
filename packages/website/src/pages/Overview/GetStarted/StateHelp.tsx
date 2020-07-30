import React, {useEffect, useState} from 'react';
import {CodeSample} from '../../../components/CodeSample';
import {Highlight} from '../../../components/Highlight';
import {Spacing} from '@cmds/spacing';

const StateHelp = () => {
    return (
        <div className="cmds-docs-typography">
            <Spacing bottom="small" top="medium">
                <h3 className="cmds-docs-heading-size-large">Overview</h3>
            </Spacing>
            <p>
                State is data stored on a per-component basis. When we use useState we get two things: the value stored
                and a setter.
            </p>
            <Spacing vertical="medium">
                <CodeSample language="js">
                    {`const [isLoading, setIsLoading] = useState(false);
    // isLoading <- current state
    // setIsLoading <- setter
    // useState(false) <- we are setting the intial value of isLoading to false`}
                </CodeSample>
            </Spacing>
            <p>
                This setter sets the state asynchronously. This is for some performance benefits (see the react docs for
                more detail). However this can cause some gotchas which we'll talk about in a bit.
            </p>
            <p>
                We can also set the type of the state using <Highlight>{'<type>'}</Highlight> if the type of the state
                is unclear. Whilst useState is usually able to determine the type based on the initial value, sometimes
                that intial value does not have specific enough type.
            </p>
            <Spacing vertical="base" bottom="medium">
                <CodeSample>{`const [names, setNames] = useState<{[key as string]: string}>({});`}</CodeSample>
            </Spacing>

            <Spacing bottom="small">
                <h3 className="cmds-docs-heading-size-large">Functional update</h3>
            </Spacing>
            <p>
                Functional updates are used if you need to set new state using old state. Initially useState shipped
                without this, with the encouragment to use useReducer in those cases. But now we have functional updates
                to prevent gotchas.
            </p>
            <p>
                React still recommends that we use useReducer for complex or multi-level state objects, as it is safer
                and allows the isolation of that logic.
            </p>
            <p>Use functional updates when:</p>
            <ul>
                <li>You need to update state using current state</li>
                <li>
                    You are using the spread syntax in your set state and you are setting it in a promise or async code
                    path
                </li>
            </ul>
            <Spacing vertical="base" bottom="medium">
                <CodeSample>{`setSomeObject(currentObject => {...currentObject, thingWeUpdate: newValue});`}</CodeSample>
            </Spacing>
            <Spacing bottom="small">
                <h3 className="cmds-docs-heading-size-large">Gotchas</h3>
            </Spacing>
            <h4 className="cmds-font-size--large cmds-font-weight--medium">Async state and promises</h4>
            <p>
                Is your state value not the value you were expecting? Are you using the current state to calculate the
                new state? Then you may have encountered on of the gotchas around async setting of state.{' '}
            </p>
            <p>
                If you are outside of the usual render cycle, such as when setTimeout is used, you should be using a
                functional update. Or potentially if the update to state using current state is complex enough,
                useReducer.
            </p>
            <p>
                Async Count Example: <a href="https://codesandbox.io/s/ancient-architecture-xeyqu-xeyqu">CodeSandbox</a>
                . This example shows a simple <Highlight>count = count + 1</Highlight> update of state and the
                differences between useState, functional update useState, and useReducer.
            </p>
            <Spacing bottom="small" top="medium">
                <h3 className="cmds-docs-heading-size-large">Further reading</h3>
            </Spacing>
            <a href="https://reactjs.org/docs/hooks-state.html">React useState docs</a>
        </div>
    );
};

export {StateHelp};
