import React, {useState, useEffect, useMemo} from 'react';
import {HashRouter as Router, useParams, Route, useLocation} from 'react-router-dom';
import {generateQueryFromState, getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {SubNavigation, SubNavigationGroup, SubNavigationItem} from '@cmds/sub-navigation';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Spacing} from '@cmds/spacing';
import {Box} from '@cmds/box';
import './SubNavigationExamples.scss';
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

const FILTER_KEYS = ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'];

const NAME_MAP = {
    snapshot: 'Snapshot',
    recipientactivity: 'Recipient Activity',
    bouncesummary: 'Bounce Summary',
    iphonex: 'iPhone X',
    samsungs21: 'Samsung s21',
    samsungnote: 'Samsung Note',
    pixel: 'Pixel',
    gmail: 'Gmail',
    yahoo: 'Yahoo',
    outlook: 'Outlook',
};

const Test = () => {
    let {test} = useParams();

    return (
        <Box spacing="medium">
            <h1 className="cmds-typography-subtitle">{NAME_MAP[test] ? NAME_MAP[test] : test}</h1>
            <p>This is an example of the sub navigation</p>
        </Box>
    );
};

const SubNavigationApp = ({exampleState}: {exampleState: any}) => {
    const generateLink = useMemo(() => {
        return (path: string) =>
            `${path}?${generateQueryFromState({
                state: exampleState,
                filterKeys: FILTER_KEYS,
            })}`;
    }, [exampleState]);

    const subItems = exampleState.hasCustomSubItems ? (
        <React.Fragment>
            <li>
                <p>prentend this is a link</p>
            </li>
            <li>
                <p>prentend this is a link 2</p>
            </li>
            <li>
                <p>prentend this is a link 3</p>
            </li>
        </React.Fragment>
    ) : null;

    return (
        <div className="c-mini-nav">
            <div className="l-sidebar">
                {exampleState.appearance === 'items' ? (
                    <SubNavigation responsive={exampleState.responsive}>
                        <SubNavigationItem
                            name="Snapshot"
                            to={generateLink('/components/sub-navigation/examples/snapshot')}
                            linkType="internal"
                        />
                        <SubNavigationItem
                            name="Recipient activity"
                            to={generateLink('/components/sub-navigation/examples/recipientactivity')}
                            linkType="internal"
                            statSlot={exampleState.stats === 'stats' ? <p>5,000</p> : null}>
                            {subItems}
                        </SubNavigationItem>
                        <SubNavigationItem
                            name="Link activity & overlay"
                            to="https://www.google.com"
                            linkType="external"
                        />
                        <SubNavigationItem name="Worldview" to="https://www.google.com" linkType="external" />
                        <SubNavigationItem
                            name="Bounce summary"
                            to={generateLink('/components/sub-navigation/examples/bouncesummary')}
                            linkType="internal"
                            statSlot={exampleState.stats === 'stats' ? <p>100</p> : null}
                        />
                        <SubNavigationItem name="Opens & clicks" to="https://www.google.com" linkType="external" />
                        <SubNavigationItem name="Email client usage" to="https://www.google.com" linkType="external" />
                    </SubNavigation>
                ) : (
                    <SubNavigation responsive={exampleState.responsive}>
                        <SubNavigationGroup name="Mobile" groupType={exampleState.appearance}>
                            <SubNavigationItem
                                name="iPhone X"
                                to={generateLink('/components/sub-navigation/examples/iphonex')}
                                linkType="internal"
                            />
                            <SubNavigationItem
                                name="Samsung Note"
                                to={generateLink('/components/sub-navigation/examples/samsungnote')}
                                linkType="internal">
                                {subItems}
                            </SubNavigationItem>
                            <SubNavigationItem
                                name="Pixel"
                                to={generateLink('/components/sub-navigation/examples/pixel')}
                                linkType="internal"
                                statSlot={exampleState.stats === 'stats' ? <p>10</p> : null}
                            />
                            <SubNavigationItem
                                name="Samsung s21"
                                to={generateLink('/components/sub-navigation/examples/samsungs21')}
                                linkType="internal"
                                statSlot={exampleState.stats === 'stats' ? <p>100</p> : null}
                            />
                        </SubNavigationGroup>
                        <SubNavigationGroup name="Web" groupType={exampleState.appearance}>
                            <SubNavigationItem
                                name="Gmail"
                                to={generateLink('/components/sub-navigation/examples/gmail')}
                                linkType="internal"
                            />
                            <SubNavigationItem
                                name="Yahoo"
                                to={generateLink('/components/sub-navigation/examples/yahoo')}
                                linkType="internal"
                                statSlot={exampleState.stats === 'stats' ? <p>53</p> : null}
                            />
                            <SubNavigationItem
                                name="Outlook"
                                to={generateLink('/components/sub-navigation/examples/Outlook')}
                                linkType="internal"
                            />
                        </SubNavigationGroup>
                    </SubNavigation>
                )}
            </div>
            <div className="l-content">
                <Route path="/components/sub-navigation/examples/:test" component={Test} />
            </div>
        </div>
    );
};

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

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={panelLayoutStyle}>
                    <ExampleRender
                        isResizable={true}
                        isFullWidth={true}
                        componentSlot={
                            <Router>
                                <SubNavigationApp exampleState={exampleState} />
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
                overrideOutput={`your code output goes here`}
            />
        </div>
    );
};
