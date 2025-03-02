import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {UsagePanel} from '../../components/UsagePanel';
import { Link } from 'react-router-dom';
import gallerypage from './CompositionExamples/composition-galleries.png';
import builderpage from './CompositionExamples/composition-builders.png';
import reportpage from './CompositionExamples/composition-reports.png';
import tablepage from './CompositionExamples/composition-table.png';
import focustaskpage from './CompositionExamples/composition-focus-task.png';
import settingspage from './CompositionExamples/composition-settings.png';
import emptypage from './CompositionExamples/composition-empty.png';
import compositioncolor1 from './CompositionExamples/composition-color1.png';
import compositioncolor2 from './CompositionExamples/composition-color2.png';
import compositioncolor3 from './CompositionExamples/composition-color3.png';

const Composition = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Composition`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Composition"
                introduction="Composition of our app is distraction-free, respects our customer's workflow, elevates their content through neutrality, and provide timely, relevant and concise information."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Color distribution</h2>}
                        id="color-distribution"
                    />
                    <p>The aim of colour use across the app is to make the content, in particular the customer’s content, take centre stage - we aim to not distract from it, or clash with those colours. This requires a certain amount of neutrality.</p>
                    <img src={compositioncolor1} alt="color composition example" style={{border: '1px solid #ebebef'}} />
                    <img src={compositioncolor2} alt="color composition example" style={{border: '1px solid #ebebef'}} />
                    <p> We give customers the ability to customise a portion of their UI colours - so we aim not to introduce strong colours that would clash with their choices.</p>
                    <p>The general guide of colour distribution across the app is roughly 60% white (or base colour in dark mode), 25% grey, 15% colour. Where colour use is usually reserved for emphasis, and at times promotional material.</p>
                    <p>On pages heavy with customer content (galleries, builders) we exclude their content from the rule and apply a similar distribution on the remaining parts of the page.</p>
                    <img src={compositioncolor3} alt="color composition example" style={{border: '1px solid #ebebef'}} />
                </div>
            </div>

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Page types</h2>}
                        id="page-types"
                    />
                    <p>Most pages can be broken down to one of a number of the following categories: Table data, galleries, creation focus tasks, report pages, builder pages, and settings pages. </p>
                </div>
            </div>

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Gallery pages</h2>}
                        id="gallery-pages"
                    />
                    <img src={gallerypage} alt="Gallery page" style={{border: '1px solid #ebebef'}} />
                    <p>Gallery pages are often one of two types - a set of templated items to help the customer get started with a powerful tool (like an email builder), where creating something beautiful is quite complex. Or a set of items the customer has created.</p>
                    <p>In each instance we aim to minimise additional items and information on the page so as not to distract from what they are doing. The two most important items for customer created galleries are them being able to identify the thumbnail visually, and the name of the item.  Whereas on template pages the thumbnails are the most important items.</p>
                </div>

                <div className="cmds-docs-usage-panel-wrapper">
                    <UsagePanel type="correct">Give the content breathing room.</UsagePanel>
                    <UsagePanel type="incorrect">Distract from the content with unnecessary information.</UsagePanel>
                </div>
            </div>

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Builder pages</h2>}
                        id="builder-pages"
                    />
                    <img src={builderpage} alt="Builder page" style={{border: '1px solid #ebebef'}} />
                    <p>In builder pages, we aim to give the customer as much workable stage as possible, while still having enough room for them to work on their editing experience and settings. We typically have a header, a sidebar, and a stage.</p>
                </div>

                <div className="cmds-docs-usage-panel-wrapper">
                    <UsagePanel type="correct">Maximize the customer workspace.</UsagePanel>
                    <UsagePanel type="incorrect">Add complexity to distract from the customer workflow.</UsagePanel>
                </div>
            </div>

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Report pages</h2>}
                        id="report-pages"
                    />
                    <img src={reportpage} alt="Report page" style={{border: '1px solid #ebebef'}}/>
                    <p>Report page composition is based on a hierarchy of actionable data. <Link to="/ui-patterns/data-visualisation">Visit our data visualisation patterns page</Link> to see what type of data visualisation is appropriate.</p>
                    <p>We aim to stick to relevant, actionable data. First in the hierarchy goes live or actionable items, then the most valuable items. For example with emails their engagement is most useful - as is their deliverability, all other items are considered secondary to this.
                    </p>
                </div>

                <div className="cmds-docs-usage-panel-wrapper">
                    <UsagePanel type="correct">Prioritize the most relevant and actionable data first.</UsagePanel>
                    <UsagePanel type="incorrect">Add vanity metrics that our customers can't easily action.</UsagePanel>
                </div>
            </div>

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Table data pages</h2>}
                        id="table-pages"
                    />
                    <img src={tablepage} alt="Table page"  style={{border: '1px solid #ebebef'}}/>
                    <p>These pages are a bread and butter list of items the customer has created - we need to take careful consideration of data density - not to overcrowd or distract from the data the customer uses in their workflow.</p>
                    <p>Where promotional material is concerned, we want to minimize the impact on ther customer workflow and allow our promotions to be dismissed.</p>
                    <p>These pages usually come with infinite scrolling pagination, search and filter customisation, a set of actions for each individual items, and where possible a set of bulk actions able to be applied to the data displayed.</p>
                    <p>Where competing tables exist, prioritisation is based on the urgency and actionability for customers.</p>
                    <div className="cmds-docs-usage-panel-wrapper">
                        <UsagePanel type="correct"><p>Ensure customers can easily scan their data and find what's most important to them</p>
                        <p>Prioritize the most relevant data first.</p></UsagePanel>
                        <UsagePanel type="incorrect"><p>Put promotional information above the customer experience.</p><p>Overcrowd the workspace with unimportnat data.</p></UsagePanel>
                    </div>
                </div>
            </div>


            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Focus task pages</h2>}
                        id="focus-task-pages"
                    />
                    <img src={focustaskpage} alt="focus task page" style={{border: '1px solid #ebebef'}}/>
                    <p>The aim of a creation focus task is to get the customer to create something with minimal friction and distraction - we aim to get the customer to create something as quickly as possible. These pages usually consist of only the minimal amount of data that we need to collect to get them started, and a continue button.</p>
                    <div className="cmds-docs-usage-panel-wrapper">
                        <UsagePanel type="correct">Use the minimum number of interactions to get the customer to create.</UsagePanel>
                        <UsagePanel type="incorrect">Distract from the core purpose of getting a customer to create something.</UsagePanel>
                    </div>
                </div>
            </div>

            

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Settings pages</h2>}
                        id="settings-pages"
                    />
                    <img src={settingspage} alt="Settings page" style={{border: '1px solid #ebebef'}}/>
                    <p>Settings pages aim for clarity on what the individual setting is and what it will achieve or change. These pages aim to be a flat set of sections with a heading and some description and an action to take. We attempt to categorise these settings where it makese sense.</p>
                
                    <div className="cmds-docs-usage-panel-wrapper">
                        <UsagePanel type="correct"><p>Ensure each setting is clear in what it controls.</p>
                        <p>Ensure customers can easily find and switch any settings they need.</p>
                        <p>Cateogirze settings in a meaningful way.</p></UsagePanel>
                        <UsagePanel type="incorrect"><p>Put settings that don't make sense together.</p></UsagePanel>
                    </div>
                </div>
            </div>
        </div>
    );
};

export {Composition};
