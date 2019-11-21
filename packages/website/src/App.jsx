import React from 'react';
import {HashRouter as Router, Route} from 'react-router-dom';
import {docs} from './docs';
import {ContentErrorBoundary} from '~components/ContentErrorBoundary';
import {Color} from '~components/Color';
import {ColorLegacy} from '~components/ColorLegacy';
import {Variables} from '~components/Variables';
import {ComponentStatus} from '~components/ComponentStatus';
import {List} from '~components/List';
import {SpacingLegacy} from '~components/SpacingLegacy';
import {SpacingExamples} from '~components/Examples/SpacingExamples';
import {Typography} from '~components/Typography';
import {TypographyLegacy} from '~components/TypographyLegacy';
import {Grid} from '~components/Grid';
import {Motion} from '~components/Motion';
import {Visibility, BreakWord, Layering, Opacity, Layout} from '~components/Utilities';
import {VoiceTone} from '~components/VoiceTone';
import {AcronymsInitialisms} from '~components/AcronymsInitialisms';
import {AddressingUsers} from '~components/AddressingUsers';
import {BrandsCompaniesProducts} from '~components/BrandsCompaniesProducts';
import {Capitalization} from '~components/Capitalization';
import {Currency} from '~components/Currency';
import {DatesTimes} from '~components/DatesTimes';
import {Errors} from '~components/Errors';
import {FileExtensions} from '~components/FileExtensions';
import {Lists} from '~components/Lists';
import {LogInLogOut} from '~components/LogInLogOut';
import {Numbers} from '~components/Numbers';
import {Punctuation} from '~components/Punctuation';
import {UIElements} from '~components/UIElements';
import {Validation} from '~components/Validation';
import {WordList} from '~components/WordList';
import {WordsPhrases} from '~components/WordsPhrases';
import {Content} from '~components/Content';
import {HomeContent} from '~components/HomeContent';
import {Sidebar} from '~components/Sidebar';
import {GettingStarted} from '~components/GettingStarted';
import {BrowseComponents} from '~components/BrowseComponents';
import './App.scss';

const componentsByCategory = docs.reduce((acc, curr) => {
    const {category, folderName} = curr;

    return {
        ...acc,
        [`/${folderName}`]: category,
    };
}, {});

const App = () => (
    <Router>
        <div className="l-docs-app c-docs-app">
            <Sidebar docs={docs} componentCategories={componentsByCategory} />

            <Route exact={true} path="/browse-components" render={() => <BrowseComponents docs={docs} />} />
            <Route exact={true} path="/" render={() => <HomeContent />} />
            <Route exact={true} path="/getting-started" render={() => <GettingStarted />} />
            <Route exact={true} path="/color" render={() => <Color />} />
            <Route exact={true} path="/color-legacy" render={() => <ColorLegacy />} />
            <Route exact={true} path="/variables" render={() => <Variables />} />
            <Route exact={true} path="/status" render={() => <ComponentStatus />} />
            <Route exact={true} path="/visibility" render={() => <Visibility />} />
            <Route exact={true} path="/break-word" render={() => <BreakWord />} />
            <Route exact={true} path="/layering" render={() => <Layering />} />
            <Route exact={true} path="/opacity" render={() => <Opacity />} />
            <Route exact={true} path="/layout" render={() => <Layout />} />
            <Route exact={true} path="/grid" render={() => <Grid />} />
            <Route exact={true} path="/list" render={() => <List />} />
            <Route exact={true} path="/motion" render={() => <Motion />} />
            <Route exact={true} path="/spacing" render={() => <SpacingExamples />} />
            <Route exact={true} path="/spacing-legacy" render={() => <SpacingLegacy />} />
            <Route exact={true} path="/typography" render={() => <Typography />} />
            <Route exact={true} path="/typography-legacy" render={() => <TypographyLegacy />} />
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
            {docs
                .filter((component) => {
                    return !component.isChildComponent;
                })
                .map((x, index) => {
                    return (
                        <Route
                            key={`route-${index}`}
                            path={`/${x.folderName}`}
                            render={(routeProps) => {
                                const {childComponents} = x;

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
                                        <Content data={{...routeProps, ...x, childComponents: childComponentsArr}} />
                                    </ContentErrorBoundary>
                                );
                            }}
                        />
                    );
                })}
        </div>
    </Router>
);

export default App;
