import React from 'react';
import {BrowserRouter as Router, Route, Link, NavLink} from 'react-router-dom';
import {docs} from './docs';
import {ExamplePanel} from './components/ExamplePanel';
import {ChangelogPanel} from './components/ChangelogPanel';
import {ContentErrorBoundary} from './components/ContentErrorBoundary';
import {Color} from './components/Color';
import {List} from './components/List';
import {Spacing} from './components/Spacing';
import {Typography} from './components/Typography';
import {Grid} from './components/Grid';
import {Motion} from './components/Motion';
import {ExampleKeyControls} from './components/ExampleKeyControls';
import {Visibility} from './components/Visibility';
import {VoiceAndTone} from './components/VoiceAndTone';
import {WritingForUsers} from './components/WritingForUsers';
import {Capitalization} from './components/Capitalization';
import {Punctuation} from './components/Punctuation';
import {WordList} from './components/WordList';
import ReactMarkdown from 'react-markdown';
import '@cmds/css-global';
import './App.scss';
import {Table, Th, Td} from '@cmds/table';
import {Menu} from '@cmds/menu';
import {CodeBlock} from './components/CodeBlock';

const defaultText =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
const renderProps = props => {
    console.log(props);
    return (
        <React.Fragment>
            <div className="c-section">
                <h1 className="cmds-heading-headline--large"
                    id="props"
                >
                    <a className="c-anchor-link"
                        href="#props"
                    >
                        Props
                    </a>
                </h1>
            </div>
            <div className="c-section c-section--wider">
                <Table>
                    <thead>
                        <tr>
                            <Th style={{width: '25%'}}>Name</Th>
                            <Th>Type</Th>
                            <Th>Default</Th>
                            <Th style={{width: '40%'}}>Description</Th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.keys(props).map((key, index) => {
                            const {description, defaultValue, required, type} = props[key];

                            return (
                                <tr key={`tr-${index}`}>
                                    <Td style={{width: '25%'}}>
                                        <code>{`${key} `}</code>
                                        {required && <span className="c-props--required">required</span>}
                                    </Td>
                                    <Td>
                                        <code>{type && type.name}</code>
                                    </Td>
                                    <Td>
                                        <code>{(defaultValue && defaultValue.value) || '-'}</code>
                                    </Td>
                                    <Td style={{width: '40%'}}>
                                        <ReactMarkdown source={description} />
                                        {(type.name === 'enum') && (
                                            <div>
                                                <h3 className="doc-enum__heading">Available values:</h3>
                                                <ul className="doc-enum__list">
                                                    {type.value.map(val => {
                                                        return (<li>{val.value}</li>);
                                                    })}
                                                </ul>
                                            </div>
                                        )}
                                    </Td>
                                </tr>
                            );
                        })}
                    </tbody>
                </Table>
            </div>
        </React.Fragment>
    );
};

const Content = data => {
    // Set placeholder docs here later instead of empty array
    const {description, folderName, name, props} = data;
    const examples = data.example ? require(`../../${folderName}/docs/examples.js`).examples : [];
    const convertCase = str =>
        str
            .split(' ')
            .map(word => `${word.charAt(0)}${word.slice(1)}`)
            .join('-');
    const formattedComponentName = convertCase(name).toLowerCase();

    const changelog = data.changelog ? data.changelogData : 'No changelog found. Please add `CHANGELOG.md` into the docs folder.';

    return (
        <div className="c-content">
            <div className="c-details">
                <div className="c-section c-section--description cmds-spacing--auto-large">
                    <h1 className="cmds-heading-headline--large">
                        <a className="c-anchor-link"
                            href={`/${folderName}`}
                        >
                            {name}
                        </a>
                    </h1>
                    <div>
                        <ReactMarkdown source={`${description || defaultText}`} />
                    </div>
                </div>
                <div className="c-section c-section--examples">
                    <h1 className="cmds-heading-headline--large"
                        id="examples"
                    >
                        <a className="c-anchor-link"
                            href="#examples"
                        >
                            Examples
                        </a>
                    </h1>
                    {examples.map((example, index) => {
                        return (<ExamplePanel {...example}
                            key={`example-${index}`}
                        />);
                    })}
                </div>
                <div className="c-section c-section--instructions cmds-spacing--auto-large">
                    <h2 className="cmds-heading-headline--large"
                        id="instructions"
                    >
                        <a className="c-anchor-link"
                            href="#instructions"
                        >
                            Instructions for usage
                        </a>
                    </h2>
                    <div className="c-tag">
                        <label className="c-tag-label">Install: </label>
                        <code>npm install @cmds/{folderName}</code>
                    </div>
                    <div className="c-tag">
                        <label className="c-tag-label">Source: </label>
                        <a className="c-tag-link"
                            href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${name.toLowerCase()}`}
                        >
                            Github
                        </a>
                    </div>
                    <div className="c-imports">
                        <div className="c-tag">
                            <label className="c-tag-label">React: </label>
                        </div>
                        <CodeBlock>
                            {`import React from 'react';
import {${name}} from '@cmds/${formattedComponentName}';`}
                        </CodeBlock>

                        <div className="c-tag">
                            <label className="c-tag-label">SASS: </label>
                        </div>
                        <CodeBlock>
                            {`@import '~@cmds/${formattedComponentName}/dist/component';`}
                        </CodeBlock>
                    </div>
                </div>
                <div className="c-section--properties cmds-spacing--auto-large">{props && renderProps(props)}</div>

                <div className="c-section c-section--changelog cmds-spacing--auto-large">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog"
                    >
                        <a className="c-anchor-link"
                            href="#changelog"
                        >
                            Changelog
                        </a>
                    </h2>
                    {<ChangelogPanel source={changelog} />}
                </div>
            </div>
        </div>
    );
};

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
                        <em>#cmds-engineers</em>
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
                            <NavLink
                                exact
                                className="normal"
                                to="/"
                            >CMDS</NavLink>
                        </h4>
                    </div>
                    <div>
                        <h4 className="cmds-heading-sub-title">Design</h4>
                        <ul>
                            <li>
                                <NavLink
                                    exact
                                    className="normal"
                                    activeClassName="is-active"
                                    to="/color"
                                >Color</NavLink>
                            </li>
                            <li>
                                <NavLink
                                    exact
                                    className="normal"
                                    activeClassName="is-active"
                                    to="/grid"
                                >Grid</NavLink>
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
                                <Content {...routeProps}
                                    {...x}
                                />
                            </ContentErrorBoundary>
                        )}
                    />
                );
            })}
        </div>
    </Router>
);

export default App;
