import React, {useEffect, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {CodeSample} from '../../../components/CodeSample';
import {Highlight} from '../../../components/Highlight';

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
                <CodeSample>{`var myContext = useContext(MyContext);`}</CodeSample>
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
            <p>User data example:</p>
            <p>
                We often need user data throughout our app, and we get all the data we need on the first load. This
                makes it a good option for using the provider pattern with context.
            </p>
            <p>First create your context:</p>
            <Spacing bottom="medium">
                <CodeSample>{`const UserContext = React.createContext<UserContext>({
    // Initial context here
});

export {UserContext};`}</CodeSample>
            </Spacing>
            <p>
                Then create your provider. In the provider render method you call the{' '}
                <Highlight>UserDataContext.Provider</Highlight> and then set the value to the state of the provider.
            </p>
            <p>
                You are setting the value to the state object because React will manage updates to state for you, and if
                you create the object for the value on each render you will be forcing the context consumers to
                re-render each time the provider re-renders.
            </p>
            <Spacing bottom="medium">
                <CodeSample>{`import {UserContext} from './UserContext';

class UserProvider extends Component<UserProps, UserState> {
    constructor(props: UserDataProps) {
        super(props);

        this.state = {
            // Set your inital state here
        };
    }

    componentDidMount() {
        const {clientId} = this.props;

        this.setState(() => ({
            clientId,
        }));

        const clientDetailsPromise = fetchClient(clientId).then((json) => {
            const {data: client} = json;

            this.setState(() => ({
                client,
            }));
        });

        const memberPermissionsPromise = fetchMembers(clientId).then(
            (json) => {
                const {data: member} = json;

                this.setState(() => ({
                    member,
                }));
            }
        );

        const featureAvailabilityPromise = fetchFeatures(featureList).then(
            (response) => {
                const {data} = response;

                this.setState(() => ({
                    features: data,
                }));
            }
        );

        Promise.all([clientDetailsPromise, memberPermissionsPromise, featureAvailabilityPromise]).then(() => {
            this.setState((state) => {
                // make any group updates

                return {
                    // any other state updates here
                    isUserDataLoaded: true,
                };
            });
        });
    }

    render() {
        const {children} = this.props;

        return <UserContext.Provider value={this.state}>{children}</UserContext.Provider>;
    }
}

export {UserProvider};`}</CodeSample>
            </Spacing>
            <p>
                You then surround your tree with the provider, like you would other providers. If you need to update the
                context from a child node, you can add functions to the state object that can be called by the child
                nodes.
            </p>
            <p>
                You can call this context using{' '}
                <Highlight>const userDataContext = useContext(UserDataContext);</Highlight> in your functional
                component.
            </p>
            <p>
                This is using non-hooks react to create the provider, so it is up to you (and maybe discuss with the
                crew beforehand) if you want to go down that route.
            </p>
            <Spacing bottom="small">
                <h3>A hooks context</h3>
            </Spacing>
            <p>There are two ways of doing a hooks based context:</p>
            <ol>
                <li>
                    Use useMemo around an object to prevent uncessary re-renders. This can be done with both useState
                    and useReducer.
                </li>
                <li>
                    Use useReducer and have two contexts, one that has the reducer state as the value, and the other
                    that has the dispatcher.
                </li>
            </ol>
            <p>
                The benefits of the first is that it is easy to set up, and keeping it to one context is easier to work
                with.
            </p>
            <p>
                The benefits of the second is that by splitting up the state and the actions, you could update state
                without needing to re-render the consumer that is updating that state. Also useMemo isn't always
                relaliable, potentially causing unnecessary renders (not a large issue though).
            </p>
            <p>
                Interactive example of useReducer and useContext for notifications here:{' '}
                <a href="https://codesandbox.io/s/hooks-notifications-conext-oj03i-oj03i">CodeSandbox</a>.
            </p>
            <Spacing bottom="small">
                <h3>Further reading</h3>
                <a href="https://reactjs.org/docs/hooks-reference.html#usecontext">React useContext docs</a>
                <a href="https://hswolff.com/blog/how-to-usecontext-with-usereducer/">
                    How to use useContext with useReducer by Harry Wolff
                </a>
            </Spacing>
        </React.Fragment>
    );
};

export {ContextHelp};
