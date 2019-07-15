import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Feedback} from '~components/Feedback';
class DatesTimes extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Dates and times</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Dates-times" />
                        </div>
                    </div>
                    <p>
                        Dates can be formatted in several ways, depending on where they&rsquo;re being displayed,
                        space available, and dropdown requirements.
                        Standard formats are:
                    </p>

                    <ul className="doc-margin-paragraph">
                        <li>23 Sep 2018</li>
                        <li>23 September, 2018</li>
                        <li>Monday, 23 September</li>
                        <li>Monday, 23 September 2018</li>
                        <li>Today</li>
                        <li>Tomorrow</li>
                        <li>Yesterday</li>
                        <li>2 Sep &ndash; 8 Oct</li>
                    </ul>

                    <p>
                        Times should always include minutes, and am or pm indicators.
                        Ranges are indicated by an <code>&amp;ndash;</code> &mdash;
                        see <a href="/#/punctuation">punctuation</a> for proper formatting with En dashes.
                    </p>

                    <ul className="doc-margin-paragraph">
                        <li>7:00pm</li>
                        <li>6:00am&ndash;6:30am</li>
                    </ul>

                    <p>You can also use relative, approximate times. Round down to the largest and most recent date or time unit.</p>

                    <ul className="doc-margin-paragraph">
                        <li>In 7 minutes</li>
                        <li>3 days ago</li>
                        <li>About a week ago</li>
                        <li>About two weeks ago</li>
                        <li>Last month</li>
                    </ul>

                    <hr />

                    <h2>Time zones</h2>
                    <p>
                        For time zones, use UTC. Make sure to respect daylight saving shifts.
                        Formatting may change depending on dropdown requirements. Standard formats are:
                    </p>
                    <ul className="doc-margin-paragraph">
                        <li>6:00am AEDST (UTC+11:00)</li>
                        <li>(UTC+11:00) Canberra, Melbourne, Sydney</li>
                        <li>(UTC+10:00) Canberra, Melbourne, Sydney</li>
                    </ul>

                    <hr />

                    <h2>Date and time combinations</h2>
                    <p>For combinations of date and time, try to minimise the commas used.</p>

                    <ul className="doc-margin-paragraph">
                        <li>23 September 2018, 7:00pm</li>
                        <li>23 October 2018, 7:00pm AEDST (UTC+11:00)</li>
                        <li>Today, 7:00pm</li>
                        <li>Sunday, 23 Sep, 9:00am</li>
                    </ul>
                </div>

                <div className="c-section c-section--changelog cmds-spacing--auto-large cmds-spacing--outer-4x-large">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog">Changelog</h2>
                    <div className="c-changelog">
                        <ReactMarkdown className="c-changelog__content"
                            source={changelog} />
                    </div>
                </div>
            </div>
        );
    }
}

export {DatesTimes};
