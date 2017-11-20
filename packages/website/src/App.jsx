import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import { docs } from './docs';
import { CodeBlock } from './components/CodeBlock';
import './App.scss';

const Content = data => {
    // Set placeholder docs here later instead of empty array
    const { description, name, props } = data;
    const examples = data.example
        ? require(`../../${data.name.toLowerCase()}/docs/examples.js`).examples
        : [];
    return (
        <div className="c-content">
            <div className="c-details">
                <h1>{name}</h1>
                <h3>{description}</h3>
                <div className="c-tag">
                    <label className="c-tag-label">Install: </label>
                    <code>yarn add @cmds/{name.toLowerCase()}</code>
                </div>
                <div className="c-tag">
                    <label className="c-tag-label">Source: </label>
                    <a>Github</a>
                </div>
                <h1>Examples</h1>
                {examples.map((example, index) => {
                    const { render: ExampleRender } = example;
                    return (
                        <div key={`example-${index}`}>
                            {example.title}
                            <ExampleRender />
                            <CodeBlock>{example.source}</CodeBlock>
                        </div>
                    );
                })}
                <h1>Props</h1>
                {Object.keys(props).map((key, index) => {
                    return (
                        <div key={`props-${index}`}>
                            {key}
                            <p>{props[key].description}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
const App = () => (
    <Router>
        <div className="c-main">
            <div className="c-nav">
                <div className="c-nav-logo">✳ CMDS</div>
                <ul>
                    <div className="c-nav-sub">COMPONENTS</div>
                    {docs.map((x, index) => {
                        return (
                            <li key={`nav-menu-${index}`}>
                                <Link to={`/${x.name.toLowerCase()}`}>
                                    > {x.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <Route exact path="/" />
            {docs.map((x, index) => {
                return (
                    <Route
                        path={`/${x.name.toLowerCase()}`}
                        key={`route-${index}`}
                        render={routeProps => (
                            <Content {...routeProps} {...x} />
                        )}
                    />
                );
            })}
        </div>
    </Router>
);

export default App;
