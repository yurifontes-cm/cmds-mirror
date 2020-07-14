import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const ContextHelp = () => {
    return (
        <React.Fragment>
            <Spacing bottom="small">
                <h3>Overview</h3>
            </Spacing>
            <p>
                useContext is a way to access a context's value within a functional component. In order to use
                useContext, you will still need to set up the context and set the provider. After that is done you can
                import the context into your file and get the value by running:
            </p>
            <Spacing bottom="medium">
                <Codeblock>{`var myContext = useContext(MyContext);`}</Codeblock>
            </Spacing>
            <Spacing bottom="small">
                <h3>What is Context?</h3>
            </Spacing>
            <p>
                Context is a way React lets the developer pass data outside of the usual props passing down the tree
                method. It is essentially desinged for global data and data that is required by many separate nodes in
                the tree.
            </p>
            <Spacing bottom="small">
                <h3>Context and re-rendering</h3>
            </Spacing>
            <p>
                The hook will be triggered when the the closest provider of that context recieves a new value. This will
                happen even if a parent component uses React.memo or shouldComponentUpdate, as the context essentially
                skips over those components.
            </p>
            <p>
                You should be careful with context because of this rendering. It means every place you use this context
                will rerender if the context value changes. It is recommended to keep your contexts small and for a
                particular function to prevent uncessary re-renders.
            </p>
            <Spacing bottom="small">
                <h3>Context as provider</h3>
            </Spacing>
            <p>
                Sometimes you may want to pass data from the server to multiple nodes deep in the node tree. A good way
                to do this is a context.
            </p>
            <p>
                You can create a component that makes fetch calls to the server. It will then save this data in state.
                It can then pass this information to the context provider as an object. Only when state changes will it
                make the consumers of the context re-render.
            </p>
            <Spacing bottom="small">
                <h3>A hooks context provider</h3>
            </Spacing>
            <Spacing bottom="small">
                <h3>Further reading</h3>
            </Spacing>
        </React.Fragment>
    );
};

export {ContextHelp};
