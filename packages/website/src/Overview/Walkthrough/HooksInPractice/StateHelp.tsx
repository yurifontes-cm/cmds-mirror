import React from 'react';
import {Codeblock} from '@cmds/codeblock';
import {Highlight} from '../Highlight';

const StateHelp = () => {
    return (
        <React.Fragment>
            <h3>useState</h3>
            <p>
                State is data stored on a per-component basis. When we use useState we get two things: the value stored
                and a setter. This setter sets the state asynchronously. This is for some performance benefits (see the
                react docs for more detail). However this can cause some gotchas which we'll talk about in a bit.
            </p>

            <Codeblock>
                {`const [isLoading, setIsLoading] = useState(false);
    // isLoading <- current state
    // setIsLoading <- setter
    // useState(false) <- we are setting the intial value of isLoading to false
    `}
            </Codeblock>

            <p>
                We can also set the type of the state using <Highlight>{'<type>'}</Highlight> if the type of the state
                is unclear
            </p>
            <Codeblock>{`const [names, setNames] = useState<{[key as string]: string}>({});`}</Codeblock>
            <h4>Gotchas</h4>
            <p>async state problems in simultaneous promises</p>
            <p>footnote with link to react docs</p>
        </React.Fragment>
    );
};

export {StateHelp};
