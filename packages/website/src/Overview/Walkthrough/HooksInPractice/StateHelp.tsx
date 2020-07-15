import React from 'react';
import {Codeblock} from '@cmds/codeblock';
import {Highlight} from '../Highlight';
import {Spacing} from '@cmds/spacing';

const StateHelp = () => {
    return (
        <React.Fragment>
            <Spacing bottom="small">
                <h3>Overview</h3>
            </Spacing>
            <p>
                State is data stored on a per-component basis. When we use useState we get two things: the value stored
                and a setter.
            </p>
            <Spacing bottom="medium">
                <Codeblock>
                    {`const [isLoading, setIsLoading] = useState(false);
    // isLoading <- current state
    // setIsLoading <- setter
    // useState(false) <- we are setting the intial value of isLoading to false`}
                </Codeblock>
            </Spacing>
            <p>
                This setter sets the state asynchronously. This is for some performance benefits (see the react docs for
                more detail). However this can cause some gotchas which we'll talk about in a bit.
            </p>
            <p>
                We can also set the type of the state using <Highlight>{'<type>'}</Highlight> if the type of the state
                is unclear
            </p>
            <Spacing bottom="base">
                <Codeblock>{`const [names, setNames] = useState<{[key as string]: string}>({});`}</Codeblock>
            </Spacing>

            <Spacing bottom="small">
                <h3>Functional update</h3>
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
            <Codeblock>{`setSomeObject(currentObject => {...currentObject, thingWeUpdate: newValue});`}</Codeblock>

            <Spacing bottom="small">
                <h3>Gotchas</h3>
            </Spacing>
            <h4 className="cmds-font-size--large cmds-font-weight--medium">Async state, promises, and arrays/object</h4>
            <p>
                Do you have an array/object of objects that doesn't contain the objects you were expecting? Then you may
                have encountered on of the gotchas around async setting of state.
            </p>
            <p>
                TLDR: to avoid this gotcha you should use useReducer or a functional update instead of regular useState
                for this senario, as we will have access to the current state when updating state. The crew will
                recommend one over the other depending on your complexity of state and the complexity of the functional
                component.
            </p>
            <p>
                Async Count Example:{' '}
                <a href="https://codesandbox.io/s/wandering-sunset-xgkp6?file=/src/App.js">Codesandbox</a>
            </p>
            <p>Array Example:</p>
            <p>
                Lets say we have a react app for a quiz website. People can sign in using a code where they get added to
                the quiz under a name.{' '}
            </p>
            <p>
                The main app page with the questions wants to poll the server to check if the quiz takers have answered
                the question yet.
            </p>
            <p>We get our state:</p>
            <Spacing bottom="base">
                <Codeblock>
                    {`type Quizer {
    name: string; 
    answered: boolean;
}

const [quizers, setQuizers] = useState<Quizer[]>([]);`}
                </Codeblock>
            </Spacing>

            <p>
                We've done the initial setup and already have all the names so we just need to poll for answers. Every
                time the question changes we need to poll for answers based on the new question id. Also you need to
                poll each quizer separately. (Is this over-engineering? Maybe. But maybe you need to use a particular
                api endpoint for some reason.)
            </p>
            <p>We get our polling function:</p>
            <Spacing bottom="base">
                <Codeblock>
                    {`const pollAnswer = (name: string, questionId: string) => {
    fetch('baseurl/' + questionId + '/' + name)
        .then(res => {
            if (!res.ok) {
                setTimeout(() => pollAnswer(name, questionId), 3000);
            }
            return res.json;
        })
        .then(json => {
            if (json.answered) {
                const updatedQuizers = quizers.map(quizer => {
                    if (quizer.name === name) {
                        return {name, answered: true}
                    }

                    return quizer;
                });
                
                setQuizers(updatedQuizers);
            } else {
                setTimeout(() => pollAnswer(name, questionId), 3000);
            }
        })
};

useEffect(() => {
    quizers.map(quizer => {
        pollAnswer(quizer.name, questionId);
    });
}, [questionId])`}
                </Codeblock>
            </Spacing>
            <p>
                The different fetch requests we are firing off may return between the first time we update quizers, and
                the time we re-render the component with the new state. Because <Highlight>quizers</Highlight> may not
                be the current state, the could still have the old quizer values, which then gets reset when we return
                the quizer from state, and then call setQuizers.
            </p>
            <p>Let's walk through this with some data.</p>
            <p>
                In our list of quizers which we have Sarah and Bob. Sarah and Bob answer around the same time, so their
                fetch requests return around the same time.
            </p>
            <p>
                Sarah's fetch request is a little faster than Bob's. So we set Sarah to true and give the updated
                quizers to the setQuizers function and we stop polling for Sarah's answer.
            </p>
            <p>
                Bob's fetch request then returns before we re-render the functional component with the new state values.
                So the quizers we look at still has Sarah set to false.
            </p>
            <p>We now set Bob to true and return the updated quizers, but this quizers list has Sarah as false.</p>
            <p>
                This means we overwrite the Sarah value, and as we are no longer polling for Sarah's answers we are now
                stuck in an unanswered state.
            </p>
            <Spacing bottom="small">
                <h3>Further reading</h3>
            </Spacing>
            <a href="https://reactjs.org/docs/hooks-state.html">React useState docs</a>
        </React.Fragment>
    );
};

export {StateHelp};
