import React, {useEffect} from 'react';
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
import lineGraphExample from './DataVisualisationExamples/LineGraphExample.png';
import pieGraphExample from './DataVisualisationExamples/PieGraphExample.png';

const DataVisualisation = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Data Visualisation';
    }, []);

    return (
        <div>
            <PageHeading
                title="Data visualisations"
                introduction="Visualisations are used to help users understand their data. Below are current UI patterns around visualisation of data."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Data can be complex to understand and find patterns in its raw form. Data visualisation, in
                        addition to summarisation in tables, helps the user understand and analyse their data.
                    </p>
                    <p>
                        Visualisation simplifies the data through representation. It can also show the data in different
                        ways, making it easier for the user to identify potential patterns.
                    </p>
                    <p>
                        While visualisation is helpful, it is important to present the same or similar information in
                        text form, both as an alternative and to help the user digest the visual interpretation.
                    </p>
                    <p>
                        This document will focus on how visualisation can be most useful in the context of Campaign
                        Monitor features.
                    </p>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-styled-links">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Accessibility</h2>}
                        id="accessibility"
                    />
                    <p>Visualisations are not friendly to screen readers.</p>
                    <p>
                        Visualisations should at least have a caption available to screen readers that describes the
                        graph in enough detail that the user undertstands what the graph is attempting to convey. Tables
                        can be an alternative way of breaking down the information in this scenario.
                    </p>
                    <p>
                        Visible captions are best as then they can also be used and understood by non-screen reader
                        users. However, potentially the design hasn't included, or doesn't have visual space for, a long
                        description. It is likely worth discussing with your team about communicating the same data in a
                        non-visual manner. Not everyone prefers visuals to text in order to understand the data. If the
                        designer does not always want it visible, being able to show or hide the caption is a potential
                        solution and also works well for showing/hiding long descriptions.
                    </p>
                    <p>
                        However if it is not possible to incorporate a caption into the visual design, it should be
                        semantically in the page without necessarily being visible. We recommend placing it above the
                        visualisation using <code>cmds-g-visuallyhidden</code> so it is easy for the screen reader to locate
                        and is announced before the graph, which can be less friendly. If the visualisation is
                        an <code>img</code>, <code>alt</code> text can be used in this case.
                    </p>
                    <p>
                        Linking to a separate page that breaks down the information without visuals is also useful to
                        improve the accessibility and understanding of visualisations. This should always be visible to
                        the user as well as accessible through screen readers.
                    </p>
                    <p>
                        W3C has a{' '}
                        <a href="https://www.w3.org/WAI/tutorials/images/complex/">
                            tutorial on complex images and visualisations
                        </a>{' '}
                        which gives guidance on how to approach accessible figures. It is highly recommended to read
                        this for implementation examples.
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
                        to compare 2 or more categories of data. In Campaign Monitor, “time” is the common x-axis with a
                        count of some kind being the y-axis.
                    </p>
                    <p>
                        There is an upper limit to how many categories before the graph becomes confusing and difficult
                        to read. Visualisations are meant to make it easier for the user.
                    </p>
                    <p>
                        Being able to limit the x-axis to focus on the most useful information can help with keeping the
                        graph readable.
                    </p>
                    <p>
                        For example, limiting the graph of opens to the first 7 days or first 24 hours is useful as the
                        scale of the x-axis will let you know what day or time your campaign performs best, and there
                        are very few clicks after 7 days as campaigns are usually timely. If you let the scale show all
                        available data, in this case, the relevant data and scale gets compressed too much to be useful.
                    </p>
                    <p>
                        Line graphs can be a little bit of a comfort graph in the context of Campaign Monitor data. A
                        check to make sure everything progresses as usual.
                    </p>
                </div>
            </div>
            <div>
                <figure id="line-graph-example">
                    <img
                        width="555px"
                        src={lineGraphExample}
                        alt="Example line graph showing opens and clicks over 24hr or 7day period"
                    />
                    <figcaption>Example line graph showing opens and clicks over 24 hour or 7 day period.</figcaption>
                </figure>
            </div>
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
                    <p>
                        Bar graphs help a user compare various categories by representing categories as a bar with the
                        value being compared is the length of the bar.
                    </p>
                    <p>
                        Good for comparing large amounts of categories if it is ordered asc/desc by the comparative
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
                    <p>
                        Column graphs help a user compare various categories by representing categories as a column with
                        the height of the column being the comparative value.
                    </p>
                    <p>
                        Should only be used to compare up 10 categories before it gets difficult to read. However it
                        doesn't need to have asc/desc order the same way a bar graph does for legibility.
                    </p>
                    <p>
                        Can also be used in a timeseries graph with more than 10 columns as the categories don't need to
                        be distinctly labelled. This makes the column graph closer to the line graph in terms of use and
                        behaviour. Datadog uses this type of column graph.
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
                    <p>
                        Pie graphs are used to compare category proportions within a dataset. They are useful to help
                        users to understand what how large categories are compared to one another.{' '}
                    </p>
                    <p>
                        Pie charts simiplify the comparing of di categories by using percentages of the whole. However
                        they cannot be used to compare very small percentage amounts with large amounts of categories as
                        it becomes too confusing to read. Pie charts are better at comparing between the larger
                        proportion categories.
                    </p>
                    <p>
                        For most scenarios, it is recommended that categories at the lower end of the percentage
                        category are grouped into one general category.
                    </p>
                    <p>
                        For example, types of email clients and the what are the most common when it comes to a user's
                        open data.
                    </p>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <figure id="pie-graph-example">
                    <img
                        width="706px"
                        src={pieGraphExample}
                        alt="Example pie graph. Most popular email clients for the email. Values: 33.3% Gmail, 16.7% Outlook, 16.7% Undetectable, 16.7% Apple Mail 13 and 14, 16.7% Windows 10 Mail."
                    />
                    <figcaption>Example pie graph showing email client percentages.</figcaption>
                </figure>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of pie graphs:</p>
                    <ul>
                        <li>A user wants to compare the bounce to deliverability percentage.</li>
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
                    <p>
                        Activity gauges are used to compare 2 statistics, usually rates, from 2 time periods. It can
                        show the user if the stat they are measuring has increased or decreased compared to the previous
                        time period. Activity gauges also use colour to show if that increase or descrease was a
                        positive or negative outcome.
                    </p>
                </div>
            </div>
            <ActivityGaugeExample />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>Examples of activity gauges:</p>
                    <ul>
                        <li>A user wants to compare the bounce rate compared to the previous month.</li>
                        <li>A user wants to compare the open rate compared to the previous month.</li>
                    </ul>
                </div>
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
                    <p className="cmds-docs-styled-links">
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
                        <li>A user wants to see their bounce rate compared to last month.</li>
                    </ul>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Geo/Map graph</h2>}
                        id="map-graph"
                    />
                    <p>
                        Geo or map graphs are for visualisation location based data. It is usually a very specific use
                        case to use these graphs, but they do help simplify location data in relation to one another.
                    </p>
                </div>
            </div>
            <div className="cmds-docs-typography">
                <p>Examples of geo/map graphs:</p>
                <ul>
                    <li>A user wants to see click and open locations across a map.</li>
                    <li>A user wants to see subscriber activity on a map to determine timezone distribution.</li>
                </ul>
            </div>
        </div>
    );
};

export {DataVisualisation};
