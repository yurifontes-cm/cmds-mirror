import React from 'react';
import {HashRouter as Router, Route} from 'react-router-dom';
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
import {Content} from '~components/Content';
import {HomeContent} from '~components/HomeContent';
import {Sidebar} from '~components/Sidebar';

const App = () => (
    <Router>
        <div>
            <Sidebar docs={docs} />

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
