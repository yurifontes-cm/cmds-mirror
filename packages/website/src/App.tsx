import React from 'react';
import 'es7-object-polyfill';
import {HashRouter as Router, Route} from 'react-router-dom';
import {navigationData} from './navigationData';
import {docsByName} from './docsByName';

import {ScrollToTop} from '~components/ScrollToTop';
import {Sidebar} from '~components/Sidebar';
import {ContentErrorBoundary} from '~components/ContentErrorBoundary';

// writing
import {VoiceTone} from '~writing/VoiceTone';
import {AcronymsInitialisms} from '~writing/AcronymsInitialisms';
import {AddressingUsers} from '~writing/AddressingUsers';
import {BrandsCompaniesProducts} from '~writing/BrandsCompaniesProducts';
import {Capitalization} from '~writing/Capitalization';
import {Currency} from '~writing/Currency';
import {DatesTimes} from '~writing/DatesTimes';
import {Errors} from '~writing/Errors';
import {FileExtensions} from '~writing/FileExtensions';
import {Lists} from '~writing/Lists';
import {LogInLogOut} from '~writing/LogInLogOut';
import {Numbers} from '~writing/Numbers';
import {Punctuation} from '~writing/Punctuation';
import {UIElements} from '~writing/UIElements';
import {Validation} from '~writing/Validation';
import {WordList} from '~writing/WordList';
import {WordsPhrases} from '~writing/WordsPhrases';

// examples
import {Content} from '~examples/Content';

// overview
import {HomeContent} from '~overview/HomeContent';
import {Walkthrough} from '~overview/Walkthrough';
import {GettingStarted} from '~overview/GettingStarted';
import {BrowseExplorer} from '~overview/BrowseComponents';
import {ComponentStatus} from '~overview/ComponentStatus';

// layout
import {Grid} from '~layout/Grid';
import {Visibility, BreakWord, Layering, Opacity, Layout} from '~layout/Utilities';
import {Templates} from '~layout/Templates';

// foundation
import {Color, ColorEnvelope} from '~foundation/Color';
import {SearchVariables} from '~foundation/Variables';
import {Motion} from '~foundation/Motion';
import {Typography} from '~foundation/Typography';
import {TypographyLegacy} from '~foundation/TypographyLegacy';

import {GenericErrorBoundary} from '~components/GenericErrorBoundary';

import {Toggle} from '@cmds/toggle';

import './App.scss';

const ContentRoute = ({routeProps, name}) => {
    const libraryComponent = docsByName[name];

    return (
        <ContentErrorBoundary>
            <Content
                data={{
                    ...routeProps,
                    ...libraryComponent,
                }}
            />
        </ContentErrorBoundary>
    );
};

console.log('10:54');

const App = () => {
    // april fools
    // const lolTheme = (event) => {
    //     const appWrapper = document.querySelector('.c-docs-app');

    //     if (event.target.checked) {
    //         appWrapper.classList.add('lol-dark');
    //     } else {
    //         appWrapper.classList.remove('lol-dark');
    //     }
    // };

    return (
        <Router>
            <ScrollToTop />
            <div className="l-docs-app c-docs-app">
                {/* April fools */}
                {/* <div style={{position: 'absolute', right: '1rem', top: '1rem'}}>
                    <Toggle
                        id="toggle-theme"
                        label="Toggle lol mode"
                        onChange={lolTheme}
                        hideLabel={true}
                    />
                </div> */}
                <Sidebar />
                {/** Overview routes  */}
                <Route exact={true} path="/browse" render={() => <BrowseExplorer />} />/
                <Route exact={true} path="/" render={() => <HomeContent />} />
                <Route exact={true} path="/status" render={() => <ComponentStatus />} />
                <Route
                    exact={true}
                    path="/walkthrough/:type?/:environment?"
                    render={(routeProps) => <Walkthrough routeProps={routeProps} />}
                />
                {/** End: Overview routes */}
                {/** Foundation routes  */}
                <Route exact={true} path="/variables" render={() => <SearchVariables />} />
                <Route exact={true} path="/color" render={() => <Color />} />
                <Route exact={true} path="/color-envelope" render={() => <ColorEnvelope />} />
                <Route exact={true} path="/motion" render={() => <Motion />} />
                <Route exact={true} path="/typography" render={() => <Typography />} />
                <Route exact={true} path="/typography-legacy" render={() => <TypographyLegacy />} />
                {/** End: Foundation routes */}
                {/** Layout routes  */}
                <Route exact={true} path="/visibility" render={() => <Visibility />} />
                <Route exact={true} path="/break-word" render={() => <BreakWord />} />
                <Route exact={true} path="/layering" render={() => <Layering />} />
                <Route exact={true} path="/opacity" render={() => <Opacity />} />
                <GenericErrorBoundary>
                    <Route path="/layout/:topic?" render={(routeParams) => <Layout routeParams={routeParams} />} />
                </GenericErrorBoundary>
                <Route exact={true} path="/grid" render={() => <Grid />} />
                <Route exact={true} path="/templates" render={() => <Templates />} />
                {/** End: Layout routes */}
                {/** Writing routes */}
                <Route exact={true} path="/voice-tone" render={() => <VoiceTone />} />
                <Route exact={true} path="/acronyms" render={() => <AcronymsInitialisms />} />
                <Route exact={true} path="/addressing-users" render={() => <AddressingUsers />} />
                <Route exact={true} path="/brands-companies-products" render={() => <BrandsCompaniesProducts />} />
                <Route exact={true} path="/capitalization" render={() => <Capitalization />} />
                <Route exact={true} path="/currency" render={() => <Currency />} />
                <Route exact={true} path="/dates-times" render={() => <DatesTimes />} />
                <Route exact={true} path="/errors" render={() => <Errors />} />
                <Route exact={true} path="/file-extensions" render={() => <FileExtensions />} />
                <Route exact={true} path="/lists" render={() => <Lists />} />
                <Route exact={true} path="/log-in-log-out" render={() => <LogInLogOut />} />
                <Route exact={true} path="/numbers" render={() => <Numbers />} />
                <Route exact={true} path="/punctuation" render={() => <Punctuation />} />
                <Route exact={true} path="/ui-elements" render={() => <UIElements />} />
                <Route exact={true} path="/validation" render={() => <Validation />} />
                <Route exact={true} path="/words" render={() => <WordList />} />
                <Route exact={true} path="/words-phrases" render={() => <WordsPhrases />} />
                {/** End: Writing routes */}
                {navigationData.map((x, index) => {
                    return (
                        <React.Fragment>
                            <Route
                                exact={true}
                                key={`route-${index}`}
                                path={`/${x.folderName}/:topic?`}
                                render={(routeProps) => <ContentRoute name={x.name} routeProps={routeProps} />}
                            />
                        </React.Fragment>
                    );
                })}
            </div>
        </Router>
    );
};

export default App;
