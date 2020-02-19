import React from 'react';
import 'es7-object-polyfill';
import {HashRouter as Router, Route} from 'react-router-dom';
import {docs} from './docs';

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
import {BrowseComponents, BrowseExplorer} from '~overview/BrowseComponents';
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

import './App.scss';

const componentsByCategory = docs.reduce((acc, curr) => {
    const {category, folderName} = curr;

    return {
        ...acc,
        [`/${folderName}`]: category,
    };
}, {});

const ContentRoute = ({routeProps, docComponent}) => {
    const {childComponents} = docComponent;

    // for each component: we create a route
    const getChildComponents = (childComponentsArray) => {
        return childComponentsArray.map((childComponentName) => {
            return docs.find((componentDoc) => {
                return componentDoc.name === childComponentName;
            });
        });
    };

    const hasChildComponents = Boolean(childComponents) && childComponents.length > 0;

    const childComponentsArr = hasChildComponents
        ? getChildComponents(childComponents)
        : [];

    return (
        <ContentErrorBoundary>
            <Content data={{...routeProps, ...docComponent, childComponents: childComponentsArr}} />
        </ContentErrorBoundary>
    );
}

const App = () => (
    <Router>
        <ScrollToTop />
        <div className="l-docs-app c-docs-app">
            <Sidebar docs={docs} componentCategories={componentsByCategory} />

            {/** Overview routes  */}
            <Route exact={true} path="/browse" render={() => <BrowseExplorer docs={docs} />} />
            <Route exact={true} path="/" render={() => <HomeContent />} />
            <Route exact={true} path="/getting-started" render={() => <GettingStarted />} />
            <Route exact={true} path="/status" render={() => <ComponentStatus />} />
            <Route exact={true} path="/walkthrough/:type?/:environment?" render={(routeProps) => <Walkthrough routeProps={routeProps} />} />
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

            {docs
                .filter((component) => {
                    return !component.isChildComponent;
                })
                .map((x, index) => {
                    return (
                        <React.Fragment>
                            <Route
                                exact={true}
                                key={`route-${index}`}
                                path={`/${x.folderName}/:topic?`}
                                render={(routeProps) => <ContentRoute docComponent={x} routeProps={routeProps} />}
                            />
                        </React.Fragment>
                    );
                })}
        </div>
    </Router>
);

export default App;
