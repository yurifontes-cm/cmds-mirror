import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import { docs } from './docs';
import { ExamplePanel } from './components/ExamplePanel';
import './App.scss';

const defaultText =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
const renderProps = props => {
    return (
        <div>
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
    );
};
const Content = data => {
    // Set placeholder docs here later instead of empty array
    const { description, name, props } = data;
    const examples = data.example
        ? require(`../../${name.toLowerCase()}/docs/examples.js`).examples
        : [];
    return (
        <div className="c-content">
            <div className="c-details">
                <h1>{name}</h1>
                <h3>{description || defaultText}</h3>
                <div className="c-tag">
                    <label className="c-tag-label">Install: </label>
                    <code>yarn add @cmds/{name.toLowerCase()}</code>
                </div>
                <div className="c-tag">
                    <label className="c-tag-label">Source: </label>
                    <a
                        href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${name.toLowerCase()}`}
                    >
                        Github
                    </a>
                </div>
                <h1>Examples</h1>
                {examples.map((example, index) => {
                    return (
                        <ExamplePanel {...example} key={`example-${index}`} />
                    );
                })}
                {props && renderProps(props)}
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
                            <li
                                key={`nav-menu-${index}`}
                                className="c-nav-item"
                            >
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
