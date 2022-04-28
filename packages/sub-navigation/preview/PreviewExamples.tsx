import React, {useEffect, useRef} from 'react';
import {HashRouter as Router, Route, useParams} from 'react-router-dom';
import {Spacing} from '@cmds/spacing';
import {SubNavigation, SubNavigationItem, SubNavigationGroup, SubNavigationProvider} from '../src';

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Just items',
                id: 'items',
            },
            {
                name: 'Base grouping',
                id: 'base',
            },
            {
                name: 'Accordion grouping',
                id: 'accordion',
            },
        ],
    },
    {
        name: 'Stats',
        id: 'stats',
        type: 'union',
        values: [
            {
                name: 'No Stats',
                id: 'noStats',
            },
            {
                name: 'Stats',
                id: 'stats',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Responsive',
                id: 'responsive',
            },
            {
                name: 'Has custom subitems',
                id: 'hasCustomSubItems',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'items',
        stats: 'noStats',
        responsive: true,
        hasCustomSubItems: false,
    },
};

const Test = () => {
    let {test, hello} = useParams();

    return (
        <h1>
            {test}
            {hello}
        </h1>
    );
};

const SubItems = ({base, hasStats}: {base: string; hasStats?: boolean}) => {
    return (
        <React.Fragment>
            <SubNavigationItem
                appearance="secondary"
                name="First item"
                to={`/interactive/interactive/${base}/first`}
                linkType="internal"
            />
            <SubNavigationItem
                appearance="secondary"
                name="Second item"
                to={`/interactive/interactive/${base}/second`}
                linkType="internal"
                statSlot={hasStats ? <p>134</p> : null}
            />
            <SubNavigationItem
                appearance="secondary"
                name="Third item"
                to={`/interactive/interactive/${base}/third`}
                linkType="internal"
            />
        </React.Fragment>
    );
};

const InteractiveExample = ({controlState}) => {
    const subNav =
        controlState.appearance === 'items' ? (
            <SubNavigation
                responsive={controlState.responsive}
                links={[
                    {
                        name: 'Snapshot',
                        to: '/interactive/interactive/snapshot',
                    },
                    {
                        name: 'Recipient activity',
                        to: '/interactive/interactive/recipientactivity',
                    },
                    {
                        name: 'Bounce summary',
                        to: '/interactive/interactive/bouncesummary',
                    },
                ]}>
                <SubNavigationItem
                    appearance="primary"
                    name="Snapshot"
                    to="/interactive/interactive/snapshot"
                    linkType="internal"
                />
                <SubNavigationItem
                    appearance="primary"
                    name="Recipient activity"
                    to="/interactive/interactive/recipientactivity"
                    linkType="internal"
                    statSlot={controlState.stats === 'stats' ? <p>221</p> : null}>
                    {controlState.hasCustomSubItems ? (
                        <SubItems base="recipientactivity" hasStats={controlState.stats === 'stats'} />
                    ) : null}
                </SubNavigationItem>
                <SubNavigationItem
                    appearance="primary"
                    name="Link activity & overlay"
                    to="https://www.google.com"
                    linkType="external"
                />
                <SubNavigationItem
                    appearance="primary"
                    name="Worldview"
                    to="https://www.google.com"
                    linkType="external"
                />
                <SubNavigationItem
                    appearance="primary"
                    name="Bounce summary"
                    to="/interactive/interactive/bouncesummary"
                    linkType="internal"
                    statSlot={controlState.stats === 'stats' ? <p>111</p> : null}
                />
                <SubNavigationItem
                    appearance="primary"
                    name="Opens & clicks"
                    to="https://www.google.com"
                    linkType="external"
                />
                <SubNavigationItem
                    appearance="primary"
                    name="Email client usage"
                    to="https://www.google.com"
                    linkType="external"
                />
            </SubNavigation>
        ) : (
            <SubNavigation responsive={controlState.responsive}>
                <SubNavigationGroup name="Mobile" groupType={controlState.appearance}>
                    <SubNavigationItem
                        appearance="primary"
                        name="iPhone X"
                        to="/interactive/interactive/iphonex"
                        linkType="internal"
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="Samsung Note"
                        to="/interactive/interactive/samsungnote"
                        linkType="internal">
                        {controlState.hasCustomSubItems ? <SubItems base="samsungnote" /> : null}
                    </SubNavigationItem>
                    <SubNavigationItem
                        appearance="primary"
                        name="Pixel"
                        to="/interactive/interactive/pixel"
                        linkType="internal"
                        statSlot={controlState.stats === 'stats' ? <p>100</p> : null}
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="Samsung s21"
                        to="/interactive/interactive/samsungs21"
                        linkType="internal"
                        statSlot={controlState.stats === 'stats' ? <p>750</p> : null}
                    />
                </SubNavigationGroup>
                <SubNavigationGroup name="Web" groupType={controlState.appearance}>
                    <SubNavigationItem
                        appearance="primary"
                        name="Gmail"
                        to="/interactive/interactive/gmail"
                        linkType="internal"
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="Yahoo"
                        to="/interactive/interactive/yahoo"
                        linkType="internal"
                        statSlot={controlState.stats === 'stats' ? <p>53</p> : null}
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="Outlook"
                        to="/interactive/interactive/Outlook"
                        linkType="internal"
                    />
                </SubNavigationGroup>
            </SubNavigation>
        );

    return (
        <div className="c-sub-nav-app">
            <Router>
                <Spacing vertical="large" horizontal="large">
                    <Spacing bottom="medium" between="small">
                        <SubNavigationProvider>{subNav}</SubNavigationProvider>
                    </Spacing>
                    <Route path="/interactive/interactive/:test/:hello?" component={Test} />
                </Spacing>
            </Router>
        </div>
    );
};

const ASection = ({name, id}: {name: string; id: string}) => {
    let {test} = useParams();
    const pref = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        if (id === test && pref.current !== null) {
            pref.current.scrollIntoView();
        }
    }, [test]);

    return (
        <Spacing vertical="large">
            <p ref={pref}>{name}</p>
        </Spacing>
    );
};

const LongPage = () => {
    return (
        <div>
            <ASection id="iphonex" name="iPhone X" />
            <ASection id="samsungnote" name="Samsung Note" />
            <ASection id="pixel" name="Pixel" />
            <ASection id="samsungs21" name="Samsung s21" />
        </div>
    );
};

const ScrollToTest = () => {
    return (
        <div className="c-sub-scroll">
            <Router>
                <Spacing below="x-large" horizontal="large">
                    <Spacing bottom="medium" between="small">
                        <SubNavigationProvider>
                            <SubNavigation
                                responsive={true}
                                links={[
                                    {
                                        name: 'iPhone X',
                                        to: '/static/scroll-to-test/iphonex',
                                    },
                                    {
                                        name: 'Samsung Note',
                                        to: '/static/scroll-to-test/samsungnote',
                                    },
                                    {
                                        name: 'Pixel',
                                        to: '/static/scroll-to-test/pixel',
                                    },
                                    {
                                        name: 'Samsung s21',
                                        to: '/static/scroll-to-test/samsungs21',
                                    },
                                ]}>
                                <SubNavigationItem
                                    appearance="primary"
                                    name="iPhone X"
                                    to="/static/scroll-to-test/iphonex"
                                    linkType="internal"
                                />
                                <SubNavigationItem
                                    appearance="primary"
                                    name="Samsung Note"
                                    to="/static/scroll-to-test/samsungnote"
                                    linkType="internal"
                                />
                                <SubNavigationItem
                                    appearance="primary"
                                    name="Pixel"
                                    to="/static/scroll-to-test/pixel"
                                    linkType="internal"
                                />
                                <SubNavigationItem
                                    appearance="primary"
                                    name="Samsung s21"
                                    to="/static/scroll-to-test/samsungs21"
                                    linkType="internal"
                                />
                            </SubNavigation>
                        </SubNavigationProvider>
                    </Spacing>
                    <Route path="/static/scroll-to-test/:test" component={LongPage} />
                </Spacing>
            </Router>
        </div>
    );
};

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) =>
            `<MyComponents type="${controlState.type}" appearance="${controlState.appearance}" />`,
    },
    {
        name: 'Scroll to test',
        category: 'Static',
        component: ScrollToTest,
    },
];

export {examples};
