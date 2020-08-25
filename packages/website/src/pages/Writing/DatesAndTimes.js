import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {CalloutPanel} from '../../components/CalloutPanel';
import {ContentList} from '../../components/ContentList';
import {HeadingWithLink} from '../../components/HeadingLink';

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
                    <code>&amp;ndash;</code> &mdash; see <a href="/#/writing/punctuation">punctuation</a> for proper
                    formatting with En dashes.
                </p>
                <p>
                    You can also use relative, approximate times. Round down to the largest and most recent date or time
                    unit.
                </p>
                <ul>
                    <li>In 7 minutes</li>
                    <li>3 days ago</li>
                    <li>About a week ago</li>
                    <li>About two weeks ago</li>
                    <li>Last month</li>
                </ul>
            </div>
            <div className="cmds-docs-typography">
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
