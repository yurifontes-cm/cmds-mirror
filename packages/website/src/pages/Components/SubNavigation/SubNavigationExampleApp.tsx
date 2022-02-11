import React, {useMemo} from 'react';
import {Route, useParams} from 'react-router-dom';
import {SubNavigation, SubNavigationGroup, SubNavigationItem} from '@cmds/sub-navigation';
import {generateQueryFromState} from '../../../utils';
import {FILTER_KEYS, NAME_MAP} from './data';
import {Box} from '@cmds/box';
import './SubNavigationExamples.scss';

const generateLink = (path: string, queryString: string) => `${path}?${queryString}`;

const Test = () => {
    let {test, secondary} = useParams();

    return (
        <Box spacing="medium">
            <h1 className="cmds-typography-subtitle">{NAME_MAP[test] ? NAME_MAP[test] : test}</h1>
            {secondary ? (
                <p className="c-test__secondary-result">
                    <em>{secondary}</em>
                </p>
            ) : null}
            <p>This is an example of the sub navigation</p>
        </Box>
    );
};

const SubItems = ({base, hasStats, queryString}: {base: string; hasStats?: boolean; queryString: string}) => {
    return (
        <React.Fragment>
            <SubNavigationItem
                appearance="secondary"
                name="First item"
                to={generateLink(`/components/sub-navigation/examples/${base}/first`, queryString)}
                linkType="internal"
            />
            <SubNavigationItem
                appearance="secondary"
                name="Second item"
                to={generateLink(`/components/sub-navigation/examples/${base}/second`, queryString)}
                linkType="internal"
                statSlot={hasStats ? <p>134</p> : null}
            />
            <SubNavigationItem
                appearance="secondary"
                name="Third item"
                to={generateLink(`/components/sub-navigation/examples/${base}/third`, queryString)}
                linkType="internal"
            />
        </React.Fragment>
    );
};

const SubNavigationExampleApp = ({exampleState}: {exampleState: any}) => {
    const queryString = useMemo(() => {
        return generateQueryFromState({
            state: exampleState,
            filterKeys: FILTER_KEYS,
        });
    }, [exampleState]);

    return (
        <div className="c-mini-nav">
            <div className="l-sidebar">
                {exampleState.appearance === 'items' ? (
                    <SubNavigation responsive={exampleState.responsive}>
                        <SubNavigationItem
                            appearance="primary"
                            name="Snapshot"
                            to={generateLink('/components/sub-navigation/examples/snapshot', queryString)}
                            linkType="internal"
                        />
                        <SubNavigationItem
                            appearance="primary"
                            name="Recipient activity"
                            to={generateLink('/components/sub-navigation/examples/recipientactivity', queryString)}
                            linkType="internal"
                            statSlot={exampleState.stats === 'stats' ? <p>5,000</p> : null}>
                            {exampleState.hasCustomSubItems ? (
                                <SubItems
                                    base="recipientactivity"
                                    queryString={queryString}
                                    hasStats={exampleState.stats === 'stats'}
                                />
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
                            to={generateLink('/components/sub-navigation/examples/bouncesummary', queryString)}
                            linkType="internal"
                            statSlot={exampleState.stats === 'stats' ? <p>100</p> : null}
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
                    <SubNavigation responsive={exampleState.responsive}>
                        <SubNavigationGroup name="Mobile" groupType={exampleState.appearance}>
                            <SubNavigationItem
                                appearance="primary"
                                name="iPhone X"
                                to={generateLink('/components/sub-navigation/examples/iphonex', queryString)}
                                linkType="internal"
                            />
                            <SubNavigationItem
                                appearance="primary"
                                name="Samsung Note"
                                to={generateLink('/components/sub-navigation/examples/samsungnote', queryString)}
                                linkType="internal">
                                {exampleState.hasCustomSubItems ? (
                                    <SubItems
                                        base="samsungnote"
                                        queryString={queryString}
                                        hasStats={exampleState.stats === 'stats'}
                                    />
                                ) : null}
                            </SubNavigationItem>
                            <SubNavigationItem
                                appearance="primary"
                                name="Pixel"
                                to={generateLink('/components/sub-navigation/examples/pixel', queryString)}
                                linkType="internal"
                                statSlot={exampleState.stats === 'stats' ? <p>10</p> : null}
                            />
                            <SubNavigationItem
                                appearance="primary"
                                name="Samsung s21"
                                to={generateLink('/components/sub-navigation/examples/samsungs21', queryString)}
                                linkType="internal"
                                statSlot={exampleState.stats === 'stats' ? <p>100</p> : null}
                            />
                        </SubNavigationGroup>
                        <SubNavigationGroup name="Web" groupType={exampleState.appearance}>
                            <SubNavigationItem
                                appearance="primary"
                                name="Gmail"
                                to={generateLink('/components/sub-navigation/examples/gmail', queryString)}
                                linkType="internal"
                            />
                            <SubNavigationItem
                                appearance="primary"
                                name="Yahoo"
                                to={generateLink('/components/sub-navigation/examples/yahoo', queryString)}
                                linkType="internal"
                                statSlot={exampleState.stats === 'stats' ? <p>53</p> : null}
                            />
                            <SubNavigationItem
                                appearance="primary"
                                name="Outlook"
                                to={generateLink('/components/sub-navigation/examples/Outlook', queryString)}
                                linkType="internal"
                            />
                        </SubNavigationGroup>
                    </SubNavigation>
                )}
            </div>
            <div className="l-content">
                <Route path="/components/sub-navigation/examples/:test/:secondary?" component={Test} />
            </div>
        </div>
    );
};

export {SubNavigationExampleApp};
