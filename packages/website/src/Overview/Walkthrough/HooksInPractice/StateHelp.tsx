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
                <h3>Gotchas</h3>
            </Spacing>
            <h4 className="cmds-font-size--large cmds-font-weight--medium">Async state, promises, and arrays/object</h4>
            <p>
                Do you have an array/object of objects that doesn't contain the objects you were expecting? Are you
                adding/removing/updating this array based on fetch requiests to the server. Are you polling for
                information to set your state?
            </p>
            <p>Then you may have encountered 'everything is async' problem.</p>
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
                Lets say we've already gotten all the names so we just need to poll for answers. Also lets say you
                want/need to poll each quizer separately. (Is this over-engineering, maybe. Potentially you need to use
                a particular api endpoint to get the answer)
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
            <p>
                Say we have a list of quizers which include Sarah and Bob. Sarah and Bob answer around the same time, so
                their fetch requests return around the same time.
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
            <p>
                To avoid this gotcha you should use useReducer instead of useState for this senario, as we will have
                access to the current state when updating state.
            </p>
            <a href="https://reactjs.org/docs/hooks-state.html">React useState docs</a>
        </React.Fragment>
    );
};

export {StateHelp};
