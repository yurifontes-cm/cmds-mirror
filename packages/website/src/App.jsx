import React, {useContext, useState, useEffect} from 'react';
import {navigationData} from './data/navigationData';
import {HeaderNavigation} from './components/HeaderNavigation';
import classNames from 'classnames';

import './fonts/Graphik-Black.ttf';
import './fonts/Graphik-Medium.ttf';
import './fonts/Graphik-Semibold.ttf';
import './fonts/Graphik-Regular.otf';
import './fonts/Graphik-Bold.ttf';
import './fonts/opensans-semibold.woff2';
import './fonts/Hack-Regular.ttf';

import {HashRouter as Router, Route, Switch, useParams, useLocation, useHistory, useRouteMatch} from 'react-router-dom';

// import './DocumentVariables.scss';
import '@solar/react-avatar/css';
import '@solar/react-button/css';
import '@solar/react-link/css';
import '@solar/react-checkbox/css';
import '@solar/react-choice-panel/css';
import '@solar/react-file-input/css';
import '@solar/react-input/css';
import '@solar/react-radio/css';
import '@solar/react-select/css';
import '@solar/react-slider/css';
import '@solar/react-toggle/css';
import '@solar/react-tooltip/css';
import '@solar/react-textarea/css';

import '@cmds/css-global/dist/cmds.css';
import '@cmds/action-bar/dist/component.css';
import '@cmds/button/dist/component.css';
import '@cmds/icon/dist/component.css';
import '@cmds/spinner/dist/component.css';
import '@cmds/lozenge/dist/component.css';
import '@cmds/spacing/dist/component.css';
import '@cmds/input/dist/component.css';
// import '@cmds/input/dist/DocumentedVariables.scss';
import '@cmds/choice/dist/component.css';
// import '@cmds/choice/dist/DocumentedVariables.scss';
import '@cmds/banner/dist/component.css';
import '@cmds/box/dist/component.css';
import '@cmds/calendar/dist/component.css';
import '@cmds/card/dist/component.css';
import '@cmds/toggle/dist/component.css';
import '@cmds/textarea/dist/component.css';
import '@cmds/cm-header/dist/component.css';
import '@cmds/codeblock/dist/component.css';
import '@cmds/colorpicker/dist/component.css';
import '@cmds/datepicker/dist/component.css';
import '@cmds/dialog/dist/component.css';
import '@cmds/divider/dist/component.css';
import '@cmds/form-label/dist/component.css';
import '@cmds/close-button/dist/component.css';
import '@cmds/inline-dialog/dist/component.css';
import '@cmds/progress/dist/component.css';
import '@cmds/select/dist/component.css';
import '@cmds/skeleton-loader/dist/component.css';
import '@cmds/tooltip/dist/component.css';
import '@cmds/toast/dist/component.css';
import '@cmds/table/dist/component.css';
import '@cmds/tabs/dist/component.css';
import '@cmds/form-hint/dist/component.css';
import '@cmds/typeahead/dist/component.css';
import '@cmds/overflow-menu/dist/component.css';
import '@cmds/tag/dist/component.css';
import '@cmds/drinks-menu/dist/component.css';
import '@cmds/snackbar/dist/component.css';
import '@cmds/avatar/dist/component.css';
import '@cmds/sub-navigation/dist/component.css';
import '@cmds/radio/dist/component.css';
import '@cmds/checkbox/dist/component.css';
import '@cmds/file-input/dist/component.css';

import './App.css';
import './AppDarkMode.css';

import {ScrollToTop} from './components/ScrollToTop';
import {LoadingComponent} from './pages/Components';

import {Navigation} from './pages/Navigation';

import {Home} from './pages/Home';
import {Stage} from './components/Stage';
import {GlobalSearch} from './components/GlobalSearch';
import {useLocalStorage} from './utils/useLocalStorage';

import {
    ComponentStatus,
    GetStarted,
    AddingToTheLibrary,
    Browse,
    SetupFrontend,
    LocalProxy,
    CreateMonolithApp,
    HooksInPractice,
} from './pages/Overview';

import {Color, Elevation, Theming, Typography, LegacyTypography, CSSLibrary, Variables, Accessibility, GlobalComponents, Helpers, DesignPrinciples} from './pages/Foundation';

import {
    Dialogs,
    Tables,
    SearchAndFilter,
    EmptyStates,
    PrivateLabelling,
    InteractiveStates,
    MobileResponsive,
    Layout,
    Tooltips,
    ErrorPatterns,
    ButtonsLinks,
    TogglesCheckboxes,
    SelectionPatterns,
    DataVisualisation,
    Composition,
} from './pages/UIPatterns';

import {
    VoiceAndTone,
    AcronymsInitialisms,
    AddressingUsers,
    BrandsCompaniesProducts,
    Capitalization,
    Currency,
    DatesAndTimes,
    Errors,
    FileExtensions,
    Lists,
    LogInSignUp,
    Numbers,
    Punctuation,
    UIElements,
    Validation,
    WordList,
    AvoidList,
} from './pages/Writing';

import {publicComponentFilter} from './utils';

import {DebugTypography} from './pages/DebugTypography';

import {Toolbar} from './components/Toolbar/Toolbar';
import {LightIcon} from './components/Toolbar/LightIcon';
import {DarkIcon} from './components/Toolbar/DarkIcon';
import {SearchIcon} from './components/Toolbar/SearchIcon';
import {InfoTip} from './components/InfoTip/InfoTip';

function App() {

    const [isGlobalSearchActive, setGlobalSearchActive] = useState(false);
    const [isMenuActive, setMenuActive] = useState(false);

    // light, dark, contrast
    const [localTheme, setLocalTheme] = useLocalStorage('cmds-docs-theme', 'light');

    useEffect(() => {
        const html = document.querySelector('html');

        html.className = `cmds-docs-html cmds-docs-html--theme-${localTheme}`;

    }, [localTheme]);

    const handleStageClick = () => {
        if (isMenuActive) {
            setMenuActive(false);
        }
    }



    return (
        <Router>
            <Route path="/:group?/:page?/:topic?/:subtopic?" render={() => <ScrollToTop />} />
            <GlobalSearch
                isGlobalSearchActive={isGlobalSearchActive} setGlobalSearchActive={(isActive) => {
                setGlobalSearchActive(isActive);
            }} />
            <div
                className={classNames({
                    'cmds-docs': true,
                    'cmds-docs--dark-mode': localTheme === 'dark',
                    'is-menu-active': isMenuActive,
                })} onClick={(event) => {
            }}>
                <Toolbar>
                    <button
                        className="cmds-docs-toolbar__button"
                        type="button"
                        onClick={() => {
                            setLocalTheme(localTheme === 'dark' ? 'light' : 'dark');
                    }}>

                            <React.Fragment>
                            {localTheme === 'light'
                            ? <LightIcon /> : null}
                            { localTheme === 'dark' ? <DarkIcon /> : null}
                        </React.Fragment>

                    </button>
                    <button
                        className="cmds-docs-toolbar__button" type="button" onClick={() => {
                            setGlobalSearchActive(true);

                    }}>
                        <SearchIcon />
                    </button>
                </Toolbar>

                <HeaderNavigation
                    onMenuClick={(e) => {
                        // e.stopPropagation();
                        setMenuActive(!isMenuActive);
                    }}
                    onClickGlobalSearch={() => {
                    setGlobalSearchActive(true);
                }}>
                    <button
                        className="c-header-navigation__toolbar-button"
                        type="button"
                        onClick={() => {
                            setLocalTheme(localTheme === 'dark' ? 'light' : 'dark');
                    }}>
                            <span className="cmds-g-visuallyhidden">Set theme</span>
                            <React.Fragment>
                            {localTheme === 'light'
                            ? <LightIcon /> : null}
                            { localTheme === 'dark' ? <DarkIcon /> : null}
                        </React.Fragment>

                    </button>
                    <button
                        className="c-header-navigation__toolbar-button" type="button" onClick={() => {
                            setGlobalSearchActive(true);

                    }}>
                        <span className="cmds-g-visuallyhidden">Search</span>
                        <SearchIcon />
                    </button>

                </HeaderNavigation>
                <Navigation />

                <Stage onClick={handleStageClick}>
                <Switch>
                    {/* Home */}
                    <Route exact={true} path="/" render={() => <Home />} />

                    {/* Overview */}
                    <Route exact={true} path="/overview/status" render={() => <ComponentStatus />} />
                    <Route exact={true} path="/overview/browse" render={() => <Browse />} />
                    <Route exact={true} path="/overview/contributing" render={() => <AddingToTheLibrary />} />

                    <Route exact={true} path="/overview/getstarted" render={() => <GetStarted />} />
                    <Route exact={true} path="/overview/component-markup" render={() => <GlobalComponents />} />
                    <Route exact={true} path="/overview/css-library" render={(routeProps) => <CSSLibrary />} />
                    <Route exact={true} path="/overview/theming" render={() => <Theming />} ></Route>

                    {!IS_PUBLIC ? <Route exact={true} path="/overview/setup-frontend" render={() => <SetupFrontend />} /> : null}
                    {!IS_PUBLIC ? <Route exact={true} path="/overview/local-proxy" render={() => <LocalProxy />} /> : null}
                    {!IS_PUBLIC ? <Route exact={true} path="/overview/create-monolith-app" render={() => <CreateMonolithApp />} /> : null}
                    {!IS_PUBLIC ? <Route exact={true} path="/overview/hooks-in-practice" render={() => <HooksInPractice />} /> : null}

                    {/* Foundation */}
                    <Route exact={true} path="/foundation/color" render={() => <Color />} />
                    <Route exact={true} path="/foundation/elevation" render={() => <Elevation />} />
                    <Route exact={true} path="/foundation/legacy-typography" render={() => <LegacyTypography />} />
                    <Route exact={true} path="/foundation/typography" render={() => <Typography />} />
                    <Route exact={true} path="/foundation/tokens" render={() => <Variables />} />
                    <Route exact={true} path="/foundation/accessibility" render={() => <Accessibility />} />
                    <Route exact={true} path="/foundation/design-principles" render={() => <DesignPrinciples />}></Route>
                    <Route exact={true} path="/foundation/helpers" render={() => <Helpers />} />

                    {/* UI Patterns */}
                    <Route exact={true} path="/ui-patterns/dialogs" render={() => <Dialogs />} />
                    <Route exact={true} path="/ui-patterns/tooltips" render={() => <Tooltips />} />
                    <Route exact={true} path="/ui-patterns/search" render={() => <SearchAndFilter />} />
                    <Route exact={true} path="/ui-patterns/tables" render={() => <Tables />} />
                    <Route exact={true} path="/ui-patterns/private-labelling" render={() => <PrivateLabelling />} />
                    <Route exact={true} path="/ui-patterns/empty-states" render={() => <EmptyStates />} />
                    <Route exact={true} path="/ui-patterns/states" render={() => <InteractiveStates />} />
                    <Route exact={true} path="/ui-patterns/buttons-links" render={() => <ButtonsLinks />} />
                    <Route exact={true} path="/ui-patterns/composition" render={() => <Composition />} />
                    <Route exact={true} path="/ui-patterns/toggles-checkboxes" render={() => <TogglesCheckboxes />} />
                    <Route exact={true} path="/ui-patterns/selection-patterns" render={() => <SelectionPatterns />} />
                    <Route exact={true} path="/ui-patterns/layout" render={() => <Layout />} />
                    <Route exact={true} path="/ui-patterns/mobile" render={() => <MobileResponsive />} />
                    <Route exact={true} path="/ui-patterns/errors" render={() => <ErrorPatterns />} />
                    <Route exact={true} path="/ui-patterns/data-visualisation" render={() => <DataVisualisation />} />

                    {/* Writing */}
                    <Route exact={true} path="/writing/voice-and-tone" render={() => <VoiceAndTone />} />
                    <Route exact={true} path="/writing/acronyms-initialisms" render={() => <AcronymsInitialisms />} />
                    <Route exact={true} path="/writing/addressing-users" render={() => <AddressingUsers />} />
                    <Route
                        exact={true}
                        path="/writing/brands-companies-products"
                        render={() => <BrandsCompaniesProducts />}
                    />
                    <Route exact={true} path="/writing/capitalization" render={() => <Capitalization />} />
                    <Route exact={true} path="/writing/currency" render={() => <Currency />} />
                    <Route exact={true} path="/writing/dates-and-times" render={() => <DatesAndTimes />} />
                    <Route exact={true} path="/writing/errors" render={() => <Errors />} />
                    <Route exact={true} path="/writing/file-extensions" render={() => <FileExtensions />} />
                    <Route exact={true} path="/writing/lists" render={() => <Lists />} />
                    <Route exact={true} path="/writing/log-in-sign-up" render={() => <LogInSignUp />} />
                    <Route exact={true} path="/writing/numbers" render={() => <Numbers />} />
                    <Route exact={true} path="/writing/punctuation" render={() => <Punctuation />} />
                    <Route exact={true} path="/writing/ui-elements" render={() => <UIElements />} />
                    <Route exact={true} path="/writing/validation" render={() => <Validation />} />
                    <Route exact={true} path="/writing/word-list" render={() => <WordList />} />
                    <Route exact={true} path="/writing/avoid-list" render={() => <AvoidList />} />
                    <Route exact={true} path="/debug-typography" render={() => <DebugTypography />} />

                    {navigationData
                        .filter((el) => {
                            return !['CardLayout', ...(!IS_PUBLIC ? [] : publicComponentFilter)].includes(el.name);
                        })
                        .map((x, index) => {
                            return (
                                <Route
                                    exact={true}
                                    key={`route-${index}`}
                                    path={`/components/${x.folderName}/:topic?/:subtopic?/:optional?`}
                                    render={(routeProps) => (
                                        <LoadingComponent routeProps={routeProps} name={x.name} key={x.folderName} />
                                    )}
                                />
                            );
                        })}
                </Switch>
            </Stage>
            </div>
        </Router>
    );
}

export default App;
