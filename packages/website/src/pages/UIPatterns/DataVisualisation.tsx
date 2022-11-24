import React, {useState, useEffect} from 'react';
import './Layout.css';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';
import {
    ActivityGaugeExample,
    BarGraphExample,
    ColumnGraphExample,
    StatusBadgeExample,
} from './DataVisualisationExamples';

const DataVisualisation = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Data Visualisation';
    }, []);

    return (
        <div>
            <PageHeading
                title="Data Visualisations"
                introduction="Visualisations are used to help users undersand their data. Below are current UI patterns around visualsation of data."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Data can be complex to understand and find patterns in its raw form. Data visualsations in
                        addition to summarisation in tables helps the user understand and analyse their data.
                    </p>
                    <p>
                        Visualisations simplify the data through representation. It can also show the data in different
                        ways, making it easier for the user to identify potential patterns.
                    </p>
                    <p>
                        This document with focus on how visualisation can be most useful in the context of campaign
                        monitor features.
                    </p>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Line graph</h2>}
                        id="line-graph"
                    />
                    <p>
                        Line graphs are useful when showing data over a continuous scale. Line graphs can also be used
                        to compare 2 or more categories of data. In campaign monitor "time" is the common x-axis with a
                        count of some kind being the y-axis.
                    </p>
                    <p>
                        There is an upper limit to how many categories before the graph becomes confusing and difficult
                        to read. Visualisations are meant to make it easier for the user.
                    </p>
                    <p>
                        Being able to limit the x-axis to focus the comparison or to limit to the most useful
                        information can help with keeping the graph readable.
                    </p>
                    <p>
                        For example, limiting the graph of opens to the first 7 days or first 24 hours is useful as the
                        scale of the x-axis will let you know what day or time your campaign performs best, and their
                        are very few clicks after 7 days as campaigns are usually timely. If you let the scale go
                        forever in this case the relevant data and scale gets compressed too much to be useful.
                    </p>
                    <p>
                        Line graphs can be a little bit of a comfort graph in the context of Campaign Monitor data. A
                        check to make sure everything progresses as usual.
                    </p>
                </div>
            </div>
            <div>Examples go here</div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of line graphs:</p>
                    <ul>
                        <li>A user wants to compare the opens and clicks of a campaign in the first 7 days.</li>
                        <li>A user wants to see subscriber count since list creation.</li>
                        <li>An agency wants to compare client subscriber count in the last 30 days.</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Bar graph</h2>}
                        id="bar-graph"
                    />
                    <p>Bar graphs help a user compare various categories.</p>
                    <p>
                        Good for comparing large amounts of categories if it is ordered asc/desc by the comparitive
                        value.
                    </p>
                </div>
            </div>
            <BarGraphExample />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of bar graphs:</p>
                    <ul>
                        <li>A user wants to compare the total deliverability, bounce, and unique open counts.</li>
                        <li>
                            A user wants to compare the total deliverability, bounce, and unique open counts across
                            campaigns.
                        </li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Column graph</h2>}
                        id="column-graph"
                    />
                    <p>Column graphs help a user compare various categories.</p>
                    <p>
                        Should only be used to compare up 10 categories before it gets difficult to read. However it
                        doesn't need to have asc/desc order the same way a bar graph does for legibility.
                    </p>
                    <p>
                        Can also be used in a timeseries graph with more than 10 columsn as the categories don't need to
                        be desinctly labled. This makes the column graph closer to the line graph in terms of use and
                        behaviour.
                    </p>
                </div>
            </div>
            <ColumnGraphExample />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of column graphs:</p>
                    <ul>
                        <li>A user wants to compare the total deliverability, bounce, and unique open counts.</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Pie Chart</h2>}
                        id="pie-graph"
                    />
                    <p>Bar gr</p>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of pie graphs:</p>
                    <ul>
                        <li>A user wants to compare the bounce to deliverability as a percent.</li>
                        <li>A user wants to see the percentage breakdown of email clients.</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Activity Gauge</h2>}
                        id="activity-gauge"
                    />
                    <p>Bar gr</p>
                </div>
            </div>
            <ActivityGaugeExample />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Geo/Map graph</h2>}
                        id="map-graph"
                    />
                    <p>Bar gr</p>
                </div>
            </div>
            <div className="cmds-docs-typography">
                <p>Examples of geo/map graphs:</p>
                <ul>
                    <li>A user wants to see click and open locations across a map.</li>
                    <li>A user wants to see subscriber activity on a map to determine timezone distribution.</li>
                </ul>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Increase/Decrease indicator</h2>}
                        id="status-badge"
                    />
                    <p>
                        Not particularly a data visualisation, this component is still useful in giving extra insight to
                        the data in a simple way. Rather than having 2 values to compare manually, this indicator will
                        show whether the statistic increased or decreased and uses colour to show whether this was a
                        positive or negative change.
                    </p>
                    <p>
                        For example, bounce rate decreasing is a positive change. So the negative number would have the
                        positive colour pill.
                    </p>
                    <p>
                        We use the <Link to="/components/status-badge">StatusBadge</Link> component in the app.
                    </p>
                </div>
            </div>
            <StatusBadgeExample />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of increase/decrease indicators:</p>
                    <ul>
                        <li>A user wants to see their subscriber growth compared to last month.</li>
                        <li>A user wants to see average click rate compared to last month.</li>
                        <li>A user want to see their bounce rate compared to last month.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export {DataVisualisation};
