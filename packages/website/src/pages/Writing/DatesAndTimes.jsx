import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {PageHeading} from '../../components/PageHeading';
import {CalloutPanel} from '../../components/CalloutPanel';
import {ContentList} from '../../components/ContentList';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Table, Tr, Th, Td} from '../../components/Table';

const DatesAndTimes = () => {
    useEffect(() => {
        document.title = `CMDS Website | Dates and times`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Dates and times"
                introduction="Dates can be formatted in several ways, depending on where they’re being displayed, space available, and dropdown requirements."
            />
            <div className="cmds-docs-stage-content-block">
                <CalloutPanel>
                    <h3 className="cmds-docs-callout-panel__heading">Standard date and time formats are:</h3>
                    <ContentList
                        items={[
                            <li>23 Sep 2018</li>,
                            <li>23 September, 2018</li>,
                            <li>Monday, 23 September</li>,
                            <li>Monday, 23 September 2018</li>,
                            <li>Today</li>,
                            <li>Tomorrow</li>,
                            <li>Yesterday</li>,
                            <li>2 Sep &ndash; 8 Oct</li>,
                        ]}
                    />
                </CalloutPanel>
            </div>
            <div className="cmds-docs-typography">
                <p>
                    Times should always include minutes, and am or pm indicators. Ranges are indicated by an{' '}
                    <code>&amp;ndash;</code> &mdash; see <Link to="/writing/punctuation">punctuation</Link> for proper
                    formatting with En dashes.
                </p>
                <HeadingWithLink component={<h2>Date formats</h2>} id="date-formats" />
                <div className="cmds-docs-table">
                    <Table>
                        <thead>
                            <Tr>
                                <Th>Long</Th>
                                <Th>Mid</Th>
                                <Th>Short</Th>
                            </Tr>
                        </thead>
                        <tbody>
                            <Tr>
                                <Td>
                                    <p>In current year:</p>
                                    <ul>
                                        <li>Monday, 1 January</li>
                                        <li>1 January</li>
                                    </ul>
                                    <p>Over a year ago:</p>
                                    <ul>
                                        <li>Monday, 1 January 2020</li>
                                        <li>1 January 2020</li>
                                    </ul>
                                </Td>
                                <Td>
                                    <ul>
                                        <li>Mon, 1 Jan 2021</li>
                                        <li>1 Jan 2021</li>
                                    </ul>
                                </Td>
                                <Td>
                                    <ul>
                                        <li>Mon, 1 Jan</li>
                                        <li>1 Jan</li>
                                    </ul>
                                </Td>
                            </Tr>
                        </tbody>
                    </Table>
                </div>
                <HeadingWithLink component={<h2>Relative dates</h2>} id="relative-dates" />
                <p>
                    You can also use relative, approximate times, with this table as a guide:
                </p>
                <div className="cmds-docs-table">
                    <Table>
                        <thead>
                            <Tr>
                                <Th>Condition</Th>
                                <Th>Date format</Th>
                                <Th>Example</Th>
                            </Tr>
                        </thead>
                        <tbody>
                            <Tr>
                                <Td>Within a minute</Td>
                                <Td>
                                    <ul>
                                        <li>Just now</li>
                                        <li>Soon</li>
                                    </ul>
                                </Td>
                                <Td>
                                    <ul>
                                        <li>Just now</li>
                                        <li>Soon</li>
                                    </ul>
                                </Td>
                            </Tr>
                            <Tr>
                                <Td>1 – 59 minutes</Td>
                                <Td>
                                    <ul>
                                        <li>In <kbd>x</kbd> minutes</li>
                                        <li><kbd>x</kbd> minutes ago</li>
                                    </ul>
                                </Td>
                                <Td>
                                    <ul>
                                        <li>In 3 minutes</li>
                                        <li>3 minutes ago</li>
                                    </ul>
                                </Td>
                            </Tr>
                            <Tr>
                                <Td>
                                    1 hour – 12 hours<br />
                                    12 – 24 hours, same calendar day
                                </Td>
                                <Td>
                                    <ul>
                                        <li>In <kbd>x</kbd> hours</li>
                                        <li><kbd>x</kbd> hours ago</li>
                                    </ul>
                                </Td>
                                <Td>
                                    <ul>
                                        <li>In 3 hours</li>
                                        <li>3 hours ago</li>
                                    </ul>
                                </Td>
                            </Tr>
                            <Tr>
                                <Td>Within 1 calendar day (before or after)</Td>
                                <Td>
                                    <ul>
                                        <li>Yesterday</li>
                                        <li>Tomorrow</li>
                                    </ul>
                                </Td>
                                <Td>
                                    <ul>
                                        <li>Yesterday</li>
                                        <li>Tomorrow</li>
                                    </ul>
                                </Td>
                            </Tr>
                            <Tr>
                                <Td>Everything else beyond</Td>
                                <Td>Regular date format (see long/mid/short table above)</Td>
                                <Td>
                                    <ul>
                                        <li>Monday, 23 September 2018</li>
                                        <li>23 September, 2018</li>
                                        <li>23 Sep 2018</li>
                                    </ul>
                                </Td>
                            </Tr>
                        </tbody>
                    </Table>
                </div>
                <HeadingWithLink component={<h2>Time zones</h2>} id="time-zones" />
                <p>
                    For time zones, use UTC. Make sure to respect daylight saving shifts. Formatting may change
                    depending on dropdown requirements. Standard formats are:
                </p>
                <ul>
                    <li>6:00am AEDST (UTC+11:00)</li>
                    <li>(UTC+11:00) Canberra, Melbourne, Sydney</li>
                    <li>(UTC+10:00) Canberra, Melbourne, Sydney</li>
                </ul>
                <h2>Date and time combinations</h2>
                <p>For combinations of date and time, try to minimise the commas used.</p>
                <ul>
                    <li>23 September 2018, 7:00pm</li>
                    <li>23 October 2018, 7:00pm AEDST (UTC+11:00)</li>
                    <li>Today, 7:00pm</li>
                    <li>Sunday, 23 Sep, 9:00am</li>
                </ul>
            </div>
        </div>
    );
};

export {DatesAndTimes};
