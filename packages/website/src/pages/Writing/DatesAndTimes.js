import React, {useEffect, useState} from 'react';
import './Writing.css';
import {Spacing} from '@cmds/spacing';
import {PageHeading} from '../../components/PageHeading';
import {CalloutPanel} from '../../components/CalloutPanel';
import {ContentList} from '../../components/ContentList';

const DatesAndTimes = () => {
    useEffect(() => {
        document.title = `CMDS Website | Dates and times`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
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
                <Spacing top="medium">
                    <p>
                        Times should always include minutes, and am or pm indicators. Ranges are indicated by an{' '}
                        <code>&amp;ndash;</code> &mdash; see <a href="/#/writing/punctuation">punctuation</a> for proper
                        formatting with En dashes.
                    </p>
                </Spacing>
                <p>
                    You can also use relative, approximate times. Round down to the largest and most recent date or time
                    unit.
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">In 7 minutes</li>
                    <li className="cmds-docs-writing-list__item">3 days ago</li>
                    <li className="cmds-docs-writing-list__item">About a week ago</li>
                    <li className="cmds-docs-writing-list__item">About two weeks ago</li>
                    <li className="cmds-docs-writing-list__item">Last month</li>
                </ul>
                <h2 className="cmds-docs-heading-size-large">Time zones</h2>
                <p>
                    For time zones, use UTC. Make sure to respect daylight saving shifts. Formatting may change
                    depending on dropdown requirements. Standard formats are:
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">6:00am AEDST (UTC+11:00)</li>
                    <li className="cmds-docs-writing-list__item">(UTC+11:00) Canberra, Melbourne, Sydney</li>
                    <li className="cmds-docs-writing-list__item">(UTC+10:00) Canberra, Melbourne, Sydney</li>
                </ul>
                <h2 className="cmds-docs-heading-size-large">Date and time combinations</h2>
                <p>For combinations of date and time, try to minimise the commas used.</p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">23 September 2018, 7:00pm</li>
                    <li className="cmds-docs-writing-list__item">23 October 2018, 7:00pm AEDST (UTC+11:00)</li>
                    <li className="cmds-docs-writing-list__item">Today, 7:00pm</li>
                    <li className="cmds-docs-writing-list__item">Sunday, 23 Sep, 9:00am</li>
                </ul>
            </div>
        </div>
    );
};

export {DatesAndTimes};
