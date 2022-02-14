import React, {useState, useEffect, useMemo} from 'react';
import {HashRouter as Router, useParams, Route, useLocation} from 'react-router-dom';
import {generateQueryFromState, getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Spacing} from '@cmds/spacing';
import {Box} from '@cmds/box';
import './SubNavigationExamples.scss';
import {FILTER_KEYS} from './data';
import {SubNavigationExampleApp} from './SubNavigationExampleApp';
/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */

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

export const SubNavigationExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'items',
        stats: 'noStats',
        responsive: true,
        hasCustomSubItems: false,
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

    const basicSubNav = `<SubNavigation${exampleState.responsive ? ' responsive={true}' : ''}>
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
                overrideOutput={`import React, {useMemo} from 'react';
import {BrowserRouter as Router, Route, useParams} from 'react-router-dom';
import {SubNavigation, SubNavigationGroup, SubNavigationItem} from '@cmds/sub-navigation';

const Example = () => {
    return (
        <Router>
            <div className="l-sidebar">
                ${exampleState.appearance === 'items' ? basicSubNav : groupingSubNav}    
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
