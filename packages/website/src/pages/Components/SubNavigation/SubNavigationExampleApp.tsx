import React, {useState, useEffect, useMemo} from 'react';
import {Route, useParams} from 'react-router-dom';
import {SubNavigation, SubNavigationGroup, SubNavigationItem} from '@cmds/sub-navigation';
import {generateQueryFromState} from '../../../utils';
import {FILTER_KEYS, NAME_MAP} from './data';
import {Box} from '@cmds/box';
import './SubNavigationExamples.scss';

const Test = () => {
    let {test} = useParams();

    return (
        <Box spacing="medium">
            <h1 className="cmds-typography-subtitle">{NAME_MAP[test] ? NAME_MAP[test] : test}</h1>
            <p>This is an example of the sub navigation</p>
        </Box>
    );
};

const SubNavigationExampleApp = ({exampleState}: {exampleState: any}) => {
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

export {SubNavigationExampleApp};
