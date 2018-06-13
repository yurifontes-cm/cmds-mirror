import React from 'react';
import {HashRouter as Router, Route, Link, NavLink} from 'react-router-dom';
import {docs} from './docs';
import {ContentErrorBoundary} from '~components/ContentErrorBoundary';
import {Color} from '~components/Color';
import {List} from '~components/List';
import {Spacing} from '~components/Spacing';
import {Typography} from '~components/Typography';
import {Grid} from '~components/Grid';
import {Motion} from '~components/Motion';
import {ExampleKeyControls} from '~components/ExampleKeyControls';
import {Visibility} from '~components/Visibility';
import {VoiceAndTone} from '~components/VoiceAndTone';
import {WritingForUsers} from '~components/WritingForUsers';
import {Capitalization} from '~components/Capitalization';
import {Punctuation} from '~components/Punctuation';
import {WordList} from '~components/WordList';
import '@cmds/css-global';
import './App.scss';
import {Menu} from '@cmds/menu';
import {Content} from '~components/Content';

const HomeContent = () => {
    return (
        <div className="doc-o-content">
            <div className="doc-o-container doc-o-paragraph">
                <h1 className="doc-h1">CMDS</h1>
                <p>
                    <strong>CMDS</strong> stands for Campaign Monitor Design Systems built with 💙. CMDS is also the name of Campaign
                    Monitor's React component library.
                </p>

                <h2 className="doc-h2">Getting Started</h2>
                <p>
                    To learn how to get CMDS into your projects, check out the{' '}
                    <a href="https://git.campmon.com/CMDS/cmds"
                        target="_blank"
                    >
                        instruction here
                    </a>.
                </p>
                <p>
                    To start with CMDS Blueprint, check out the{' '}
                    <a href="https://git.campmon.com/CMDS/blueprints/tree/master/packages/react-app"
                        target="_blank"
                    >
                        instruction here
                    </a>.
                </p>

                <h2 className="doc-h2">Getting involved</h2>
                <p>
                    We welcome issue and code contributions. Please start by joining our slack channel{' '}
                    <strong>
                        <em>#ui-cm</em>
                    </strong>
                </p>
            </div>
        </div>
    );
};

const App = () => (
    <Router>
        <div className="c-main">
            <div className="c-sidebar">
                <Menu>
                    <div>
                        <h4 className="cmds-heading-sub-title">
                            <NavLink className="normal"
                                exact={true}
                                to="/"
                            >
                                CMDS
                            </NavLink>
                        </h4>
                    </div>
                    <div>
                        <h4 className="cmds-heading-sub-title">Design</h4>
                        <ul>
                            <li>
                                <NavLink activeClassName="is-active"
                                    className="normal"
                                    exact={true}
                                    to="/color"
                                >
                                    Color
                                </NavLink>
                            </li>
                            <li>
                                <NavLink activeClassName="is-active"
                                    className="normal"
                                    exact={true}
                                    to="/grid"
                                >
                                    Grid
                                </NavLink>
                            </li>
                            <li>
                                <Link to="/list">List</Link>
                            </li>
                            <li>
                                <Link to="/motion">Motion</Link>
                            </li>
                            <li>
                                <Link to="/spacing">Spacing</Link>
                            </li>
                            <li>
                                <Link to="/typography">Typography</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="cmds-heading-sub-title">Copy</h4>
                        <ul>
                            <li>
                                <Link to="/voice">Voice and Tone</Link>
                            </li>
                            <li>
                                <Link to="/writing">Writing for Users</Link>
                            </li>
                            <li>
                                <Link to="/capitalization">Capitalization</Link>
                            </li>
                            <li>
                                <Link to="/punctuation">Punctuation</Link>
                            </li>
                            <li>
                                <Link to="/words">Word List</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="cmds-heading-sub-title">Components</h4>
                        <ul>
                            {docs.map((x, index) => {
                                return (
                                    <li key={`nav-menu-${index}`}>
                                        <Link to={`/${x.folderName}`}>{x.name}</Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                    <div>
                        <h4 className="cmds-heading-sub-title">Utilities</h4>
                        <ul>
                            <li>
                                <Link to="/key-controls">Key Controls</Link>
                            </li>
                            <li>
                                <Link to="/visibility">Visibility</Link>
                            </li>
                        </ul>
                    </div>
                </Menu>
            </div>

            <Route exact={true}
                path="/"
                render={() => <HomeContent />}
            />
            <Route exact={true}
                path="/color"
                render={() => <Color />}
            />
            <Route exact={true}
                path="/key-controls"
                render={() => <ExampleKeyControls />}
            />
            <Route exact={true}
                path="/visibility"
                render={() => <Visibility />}
            />
            <Route exact={true}
                path="/grid"
                render={() => <Grid />}
            />
            <Route exact={true}
                path="/list"
                render={() => <List />}
            />
            <Route exact={true}
                path="/motion"
                render={() => <Motion />}
            />
            <Route exact={true}
                path="/spacing"
                render={() => <Spacing />}
            />
            <Route exact={true}
                path="/typography"
                render={() => <Typography />}
            />
            <Route exact={true}
                path="/voice"
                render={() => <VoiceAndTone />}
            />
            <Route exact={true}
                path="/writing"
                render={() => <WritingForUsers />}
            />
            <Route exact={true}
                path="/capitalization"
                render={() => <Capitalization />}
            />
            <Route exact={true}
                path="/punctuation"
                render={() => <Punctuation />}
            />
            <Route exact={true}
                path="/words"
                render={() => <WordList />}
            />
            {docs.map((x, index) => {
                return (
                    <Route
                        key={`route-${index}`}
                        path={`/${x.folderName}`}
                        render={routeProps => (
                            <ContentErrorBoundary>
                                <Content data={{...routeProps, ...x}} />
                            </ContentErrorBoundary>
                        )}
                    />
                );
            })}
        </div>
    </Router>
);

export default App;
