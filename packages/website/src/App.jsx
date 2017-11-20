import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import { docs } from './docs';
import './App.scss';

const Content = data => {
    return (
        <div className="c-content">
            <div className="c-details">
                <h2>{data.name}</h2>
                {data.description}
                <div>
                    Props:
                    {Object.keys(data.props).map(key => {
                        return (
                            <div>
                                <br />
                                {key}
                                <p>{data.props[key].description}</p>
                            </div>
                        );
                    })}
                </div>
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
                    {docs.map(x => {
                        return (
                            <li>
                                <Link to={`/${x.name.toLowerCase()}`}>
                                    > {x.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <Route exact path="/" />
            {docs.map(x => {
                return (
                    <Route
                        path={`/${x.name.toLowerCase()}`}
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
