import React, {useState, useEffect} from 'react';
import {HashRouter as Router} from 'react-router-dom';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {FILTER_KEYS} from './data';
import {SubNavigationExampleApp} from './SubNavigationExampleApp';

import './SubNavigationExamples.scss';
/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */

const controls = [
    {
        name: 'Composition',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Just Items',
                id: 'items',
            },
            {
                name: 'Groups',
                id: 'groups',
            },
            {
                name: 'Scroll to section',
                id: 'scroll',
            },
        ],
    },
    {
        name: 'SubNavigationGroup Appearance',
        id: 'appearance',
        viewCategories: ['groups'],
        type: 'union',
        values: [
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Accordion',
                id: 'accordion',
            },
        ],
    },
    {
        name: 'Stats',
        id: 'stats',
        viewCategories: ['items', 'groups'],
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
                hideOption: (controlState: any) => {
                    return controlState.viewCategory === 'scroll';
                },
                id: 'hasCustomSubItems',
            },
            {
                name: 'Link name in button',
                id: 'nameButton',
            },
        ],
    },
];

export const SubNavigationExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'base',
        stats: 'noStats',
        responsive: true,
        hasCustomSubItems: false,
        nameButton: true,
        viewCategory: 'items',
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();

        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: FILTER_KEYS,
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const panelLayoutStyle = {
        display: 'grid',
        gridTemplateColumns: '1fr 250px',
    };

    const mappedOptions = {};

    const basicSubNav = `<SubNavigation${exampleState.responsive ? ' responsive={true}' : ''}${
        exampleState.nameButton ? ' links={links}' : ''
    }>
                    <SubNavigationItem
                        appearance="primary"
                        name="Snapshot"
                        to="/snapshot"
                        linkType="internal"
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="Recipient activity"
                        to="/recipientactivity"
                        linkType="internal"${
                            exampleState.stats === 'stats'
                                ? `
                        statSlot={<p>5,000</p>}`
                                : ''
                        }
                        ${
                            exampleState.hasCustomSubItems
                                ? `>
                        <SubNavigationItem
                            appearance="secondary"
                            name="First item"
                            to="/recipientactivity/first"
                            linkType="internal"
                        />
                        <SubNavigationItem
                            appearance="secondary"
                            name="Second item"
                            to="/recipientactivity/second"
                            linkType="internal"
                        />
                        <SubNavigationItem
                            appearance="secondary"
                            name="Third item"
                            to="/recipientactivity/third"
                            linkType="internal"
                        />
                    </SubNavigationItem>`
                                : `/>`
                        }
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
                        to="/bouncesummary"
                        linkType="internal"${
                            exampleState.stats === 'stats'
                                ? `
                        statSlot={<p>100</p>}`
                                : ''
                        }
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
                </SubNavigation>`;

    const groupingSubNav = `<SubNavigation${exampleState.responsive ? ' responsive={true}' : ''}>
                    <SubNavigationGroup name="Mobile" groupType="${exampleState.appearance}">
                        <SubNavigationItem
                            appearance="primary"
                            name="iPhone X"
                            to="/iphonex"
                            linkType="internal"
                        />
                        <SubNavigationItem
                            appearance="primary"
                            name="Samsung Note"
                            to="/samsungnote"
                            linkType="internal"${
                                exampleState.hasCustomSubItems
                                    ? `>
                            <SubNavigationItem
                                appearance="secondary"
                                name="First item"
                                to="/samsungnote/first"
                                linkType="internal"
                            />
                            <SubNavigationItem
                                appearance="secondary"
                                name="Second item"
                                to="/samsungnote/second"
                                linkType="internal"
                            />
                            <SubNavigationItem
                                appearance="secondary"
                                name="Third item"
                                to="/samsungnote/third"
                                linkType="internal"
                            />
                        </SubNavigationItem>`
                                    : `/>`
                            }
                        <SubNavigationItem
                            appearance="primary"
                            name="Pixel"
                            to="/pixel"
                            linkType="internal"${
                                exampleState.stats === 'stats'
                                    ? `
                            statSlot={<p>10</p>}`
                                    : ''
                            }/>
                        <SubNavigationItem
                            appearance="primary"
                            name="Samsung s21"
                            to="/samsungs21"
                            linkType="internal"${
                                exampleState.stats === 'stats'
                                    ? `
                            statSlot={<p>100</p>}`
                                    : ''
                            }
                        />
                    </SubNavigationGroup>
                    <SubNavigationGroup name="Mobile" groupType="${exampleState.appearance}">
                        <SubNavigationItem
                            appearance="primary"
                            name="Gmail"
                            to="/gmail"
                            linkType="internal"
                        />
                        <SubNavigationItem
                            appearance="primary"
                            name="Yahoo"
                            to="/yahoo"
                            linkType="internal"${
                                exampleState.stats === 'stats'
                                    ? `
                            statSlot={<p>53</p>}`
                                    : ''
                            }
                        />
                        <SubNavigationItem
                            appearance="primary"
                            name="Outlook"
                            to="/outlook"
                            linkType="internal"
                        />
                    </SubNavigationGroup>
                </SubNavigation>`;

    const scrollExample = `<SubNavigation${exampleState.responsive ? ' responsive={true}' : ''}>
                    <SubNavigationItem
                        appearance="primary"
                        name="No scroll match"
                        to="/noscrollmatch"
                        linkType="internal"
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="iPhone X"
                        to="/iphonex"
                        linkType="internal"
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="Samsung Note"
                        to="/samsungnote"
                        linkType="internal"
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="Pixel"
                        to="/pixel"
                        linkType="internal"
                    />
                    <SubNavigationItem
                        appearance="primary"
                        name="Samsung s21"
                        to="/samsungs21"
                        linkType="internal"
                    />
                </SubNavigation>`;

    const scrollSetupExample = `
// Page setup for scroll example
const ASection = ({name, id}: {name: string; id: string}) => {
    let {test} = useParams();
    const h1Ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (id === test && h1Ref.current !== null) {
            h1Ref.current.scrollIntoView();
        }
    }, [test]);

    return (
        <Box id="subnavigation-section-box" spacing="medium">
            <h1 ref={h1Ref} className="cmds-typography-subtitle">
                // Section header here
            </h1>
            <p>
                // Your section
            </p>
        </Box>
    );
};

const TestPage = () => {
    return (
        <div className="c-test-page">
            <ASection id="iphonex" name="iPhone X" />
            <ASection id="samsungnote" name="Samsung Note" />
            <ASection id="pixel" name="Pixel" />
            <ASection id="samsungs21" name="Samsung s21" />
        </div>
    );
};

// SubNavigation components`;

    const exampleLinkGeneration = exampleState.nameButton
        ? `
const links = [
    ${
        exampleState.viewCategory === 'items'
            ? `{
        name: 'Snapshot',
        to: '/components/sub-navigation/examples/snapshot',
    },
    {
        name: 'Recipient activity',
        to: '/components/sub-navigation/examples/recipientactivity',
    },
    {
        name: 'Bounce summary',
        to: '/components/sub-navigation/examples/bouncesummary',
    }`
            : ''
    }${
              exampleState.viewCategory === 'groups'
                  ? `{
        name: 'iPhone X',
        to: '/components/sub-navigation/examples/iphonex',
    },
    {
        name: 'Samsung Note',
        to: '/components/sub-navigation/examples/samsungnote',
    },
    {
        name: 'Pixel',
        to: '/components/sub-navigation/examples/pixel',
    },
    {
        name: 'Samsung s21',
        to: '/components/sub-navigation/examples/samsungs21',
    },
    {
        name: 'Gmail',
        to: '/components/sub-navigation/examples/gmail',
    },
    {
        name: 'Yahoo',
        to: '/components/sub-navigation/examples/yahoo',
    },
    {
        name: 'Outlook',
        to: '/components/sub-navigation/examples/Outlook',
    }`
                  : ''
          }${
              exampleState.viewCategory === 'scroll'
                  ? `{
        name: 'iPhone X',
        to: '/components/sub-navigation/examples/iphonex',
    },
    {
        name: 'Samsung Note',
        to: '/components/sub-navigation/examples/samsungnote',
    },
    {
        name: 'Pixel',
        to: '/components/sub-navigation/examples/pixel',
    },
    {
        name: 'Samsung s21',
        to: '/components/sub-navigation/examples/samsungs21',
    }`
                  : ''
          }
];`
        : '';

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={panelLayoutStyle}>
                    <ExampleRender
                        isResizable={true}
                        isFullWidth={true}
                        componentSlot={
                            <Router>
                                <SubNavigationExampleApp exampleState={exampleState} />
                            </Router>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['isDismissible']}
                name="SubNavigation"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={mappedOptions}
                overrideOutput={`${
                    exampleState.viewCategory === 'scroll'
                        ? "import React, {useEffect, useRef} from 'react';"
                        : "import React from 'react';"
                }
import {BrowserRouter as Router, Route, useParams} from 'react-router-dom'; // must be react-router-dom@5.2.0
import {SubNavigationProvider, SubNavigation, SubNavigationGroup, SubNavigationItem} from '@cmds/sub-navigation';
${exampleLinkGeneration}
${exampleState.viewCategory === 'scroll' ? scrollSetupExample : ''}

const Example = () => {
    return (
        <Router>
            <div className="l-sidebar">
                <SubNavigationProvider>
                    ${exampleState.viewCategory === 'items' ? basicSubNav : ''}${
                    exampleState.viewCategory === 'groups' ? groupingSubNav : ''
                }${exampleState.viewCategory === 'scroll' ? scrollExample : ''}
                </SubNavigationProvider>
            </div>
            <div className="l-content">
                <Route path="/components/sub-navigation/examples/:test/:secondary?" component={TestPage} />
            </div>
        </Router>;
};

export {Example};
`}
            />
        </div>
    );
};
