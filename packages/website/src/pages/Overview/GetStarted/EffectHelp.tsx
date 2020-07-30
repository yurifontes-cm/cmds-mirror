import React, {useEffect, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {CodeSample} from '../../../components/CodeSample';

const EffectHelp = () => {
    return (
        <React.Fragment>
            <Spacing bottom="small">
                <h3>Overview</h3>
            </Spacing>
            <p>
                Effects are actions that should happen after render has occurred. They are "side effects" of a render.
            </p>
            <p>useEffect takes two parameters: a function, and an optional array</p>
            <Spacing bottom="medium">
                <CodeSample>{`useEffect(()=> {}, []);`}</CodeSample>
            </Spacing>
            <p>The function that we pass the useEffect is the action that occurs after a render.</p>
            <p>
                However we may not want that action to occur after every render, which is where the second parameter
                becomes useful.
            </p>
            <p>
                The array that we pass in contains the variables that we want to check to see if they have changed
                between renders. If they have, the useEffect will enact the action.
            </p>
            <p>The effect always happens on first render (because we go from nothing to something).</p>
            <p>
                If we only want something to happen once on first load, we pass an empty array. As nothing changes
                between subsequent renders it won't call the action again.
            </p>
            <p>If we want something to happen every render, we don't have to pass anything.</p>
            <Spacing bottom="medium">
                <CodeSample>{`useEffect(()=> {}, []); // after first render
useEffect(() => {}, [something]); // after first render and when 'something' changes
useEffect(() => {}); // after every render`}</CodeSample>
            </Spacing>
            <p>
                In CM we usually use useEffect to fetch data on load of a component, or as a side effect of state or
                props changing. The React docs point out this article{' '}
                <a href="https://www.robinwieruch.de/react-hooks-fetch-data">
                    "How to fetch data with React Hooks?" by Robin Wieruch
                </a>{' '}
                as it walks you through how useEffect is used with useState and useReducer to fetch and store data.
            </p>

            <Spacing bottom="small">
                <h3>Clean up</h3>
            </Spacing>
            <p>
                Potentially you want to clean up something when the component unmounts or before the next effect. You
                can do this by returning a function from the function that you give the useEffect.
            </p>

            <Spacing bottom="medium">
                <CodeSample>{`useEffect(() => {
    return () => {
        // this will happen when the component unmounts
        console.log('cleanup');
    };
}, []);

useEffect(() => {
    console.log(something);
    return () => {
        // this will happen before the next effect caused by 'something' changing
        console.log('cleanup ' + something);
    };
}, [something]);`}</CodeSample>
            </Spacing>

            <Spacing bottom="small">
                <h3>Further reading</h3>
            </Spacing>
            <a href="https://reactjs.org/docs/hooks-effect.html">React useEffect docs</a>
            <p>
                This first section of{' '}
                <a href="https://reactjs.org/docs/hooks-faq.html#performance-optimizations">
                    Performance Optimizations
                </a>{' '}
                goes into useEffect optimisations
            </p>
        </React.Fragment>
    );
};

export {EffectHelp};
