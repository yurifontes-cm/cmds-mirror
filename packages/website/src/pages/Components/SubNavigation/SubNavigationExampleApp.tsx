import React, {useEffect, useMemo, useRef} from 'react';
import {Route, useParams} from 'react-router-dom';
import {SubNavigation, SubNavigationGroup, SubNavigationItem, SubNavigationProvider} from '@cmds/sub-navigation';
import {generateQueryFromState} from '../../../utils';
import {FILTER_KEYS, NAME_MAP} from './data';
import {Box} from '@cmds/box';
import './SubNavigationExamples.scss';

const generateLink = (path: string, queryString: string) => `${path}?${queryString}`;

const Test = () => {
    const {test, secondary} = useParams();

    return (
        <Box appearance="light" id="subnavigation-example-box" spacing="medium">
            <h1 className="cmds-typography-subtitle">{NAME_MAP[test] ? NAME_MAP[test] : test}</h1>
            {secondary ? (
                <p className="c-test__secondary-result">
                    <em>{secondary}</em>
                </p>
            ) : null}
            <p>This is an example of the sub navigation. Click on an item to see an active link.</p>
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

const ASection = ({name, id}: {name: string; id: string}) => {
    const {test} = useParams();
    const h1Ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (id === test && h1Ref.current !== null) {
            h1Ref.current.scrollIntoView();
        }
    }, [test]);

    return (
        <Box appearance="light" id="subnavigation-section-example-box" spacing="medium">
            <h1 ref={h1Ref} className="cmds-typography-subtitle">
                {name}
            </h1>
            <p>This is an example of the scroll sub navigation</p>
        </Box>
    );
};

const LongPage = () => {
    return (
        <div className="c-long-page">
            <ASection id="iphonex" name="iPhone X" />
            <ASection id="samsungnote" name="Samsung Note" />
            <ASection id="pixel" name="Pixel" />
            <ASection id="samsungs21" name="Samsung s21" />
        </div>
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
                <SubNavigationProvider>
                    {exampleState.viewCategory === 'items' ? (
                        <SubNavigation
                            responsive={exampleState.responsive}
                            links={
                                exampleState.nameButton
                                    ? [
                                          {
                                              name: 'Snapshot',
                                              to: '/components/sub-navigation',
                                          },
                                          {
                                              name: 'Recipient activity',
                                              to: '/components/sub-navigation/examples/recipientactivity',
                                          },
                                          {
                                            name: 'Link activity & overlay',
                                            to: '/components/sub-navigation/examples/link-activity',
                                          },
                                          {
                                              name: 'Bounce summary',
                                              to: '/components/sub-navigation/examples/bouncesummary',
                                          },

                                      ]
                                    : undefined
                            }>
                            <SubNavigationItem
                                appearance="primary"
                                name="Snapshot"
                                exact={true}
                                to={generateLink('/components/sub-navigation', queryString)}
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
                                to={generateLink('/components/sub-navigation/examples/link-activity', queryString)}
                                linkType="internal"
                            />
                            <SubNavigationItem
                                appearance="primary"
                                name="Worldview"
                                to={generateLink('/components/sub-navigation/examples/worldview', queryString)}
                                linkType="internal"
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
                                to={generateLink('/components/sub-navigation/examples/opens-clicks', queryString)}
                                linkType="internal"
                            />
                            <SubNavigationItem
                                appearance="primary"
                                name="Email client usage"
                                to={generateLink('/components/sub-navigation/examples/email-clients', queryString)}
                                linkType="internal"
                            />
                        </SubNavigation>
                    ) : null}
                    {exampleState.viewCategory === 'groups' ? (
                        <SubNavigation
                            responsive={exampleState.responsive}
                            links={
                                exampleState.nameButton
                                    ? [
                                          {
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
                                          },
                                      ]
                                    : undefined
                            }>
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
                    ) : null}
                    {exampleState.viewCategory === 'scroll' ? (
                        <SubNavigation
                            responsive={exampleState.responsive}
                            links={
                                exampleState.nameButton
                                    ? [
                                          {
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
                                      ]
                                    : undefined
                            }>
                            <SubNavigationItem
                                appearance="primary"
                                name="No scroll match"
                                to={generateLink('/components/sub-navigation/examples/noscrollmatch', queryString)}
                                linkType="internal"
                            />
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
                                linkType="internal"
                            />
                            <SubNavigationItem
                                appearance="primary"
                                name="Pixel"
                                to={generateLink('/components/sub-navigation/examples/pixel', queryString)}
                                linkType="internal"
                            />
                            <SubNavigationItem
                                appearance="primary"
                                name="Samsung s21"
                                to={generateLink('/components/sub-navigation/examples/samsungs21', queryString)}
                                linkType="internal"
                            />
                        </SubNavigation>
                    ) : null}
                </SubNavigationProvider>
            </div>
            <div className="l-content">
                {exampleState.viewCategory === 'scroll' ? (
                    <Route path="/components/sub-navigation/examples/:test/:secondary?" component={LongPage} />
                ) : (
                    <Route path="/components/sub-navigation/examples/:test/:secondary?" component={Test} />
                )}
            </div>
        </div>
    );
};

export {SubNavigationExampleApp};
