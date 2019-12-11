import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
import {Codeblock} from '@cmds/codeblock';
import {Banner} from '@cmds/banner';
import {Divider} from '@cmds/divider';

const GettingStarted = () => {
    return (
        <div className="c-content">
            <Spacing outsideSize="xx-large">
                <Spacing childrenSize="base">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Getting started</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="GettingStarted" />
                        </div>
                    </div>
                    <p className="doc-shortdesc">A guide to getting familiar with using CMDS.</p>
                </Spacing>
            </Spacing>
            <div className="doc-description">
                <h2 className="doc-h2">What is CMDS?</h2>
                <blockquote><strong>CMDS</strong> stands for Campaign Monitor Design System. CMDS serves to facilitate product teams in building UI, by providing installable packages for individual components, guidelines for copy, and standards for color, typography, and other aspects of design. Every component is built to HTML/CSS and JavaScript crew standards.</blockquote>
                <p>CMDS is maintained by the UI Services team but has been contributed to by other engineers, so we welcome your suggestions and input. <span role="img" aria-label="Speech bubble">💬</span> Get in touch with us in the <strong>#ui-cm</strong> Slack channel. Our aim is to help teams become more self-sufficient with the help of CMDS. Read <a href="https://campmon.com/wiki/display/US/UI+services+product+team+process+playbook">our playbook on the wiki</a> for more on our process of working with other teams.</p>
                <h2 className="doc-h2">How do I start using it?</h2>
                <p>To get started, you have a few options:</p>
                <ul>
                    <li>To create a new component or React app in the monolith, use your command line to <code>cd</code> to the <strong>createsend.com/app</strong> folder, run <code>yarn run create</code>, and follow the prompts (<a href="https://git.campmon.com/Freshview/createsend.com/blob/master/app/README.md">read more</a>).</li>
                    <li>To set up a React application and play with components locally, use the <a href="https://git.campmon.com/CMDS/cm-tools/tree/master/packages/blueprint-react-app">blueprint-react-app</a>.</li>
                    <li>To spin up a preview app with multiple components with their own routes, use <a href="https://git.campmon.com/CMDS/cm-utils/tree/master/packages/react-preview-app">React-Preview-App</a>.</li>
                </ul>
                <p>Not sure which one to use? Ask UI Services and we’ll be happy to help! <span role="img" aria-label="Smiling face">🙂</span></p>
                <h3 className="doc-h3">Installing components</h3>
                <p>If you are working in the monolith, some components may already be used on some pages, so there is no need to install them again.</p>
                <Banner appearance="info" heading="Upgrading packages in the monolith">
                    Don’t upgrade components in the monolith to any major versions (i.e. from 2.0.0 to 3.0.0) unless you have consulted UI Services first, as usage of the component will need to be checked before doing so.
                </Banner>
                <p>To install a component anywhere, visit the <strong>Installation</strong> tab of any component you want to install. Run the yarn command in your command line to install the component:</p>
                <Codeblock>{`yarn add @cmds/banner`}</Codeblock>
                <h3 className="doc-h3">Adding components to your app</h3>
                <p>Import the component into the top of your React app.</p>
                <Codeblock langauge="js">{`import {Banner} from '@cmds/banner';`}</Codeblock>
                <p>Include the internal CSS and the global CSS before your import. This will ensure you have access to all variables and utilities in CMDS. It is important that you import the CSS for the component as well, so that your component looks exactly how it appears in the CMDS examples.</p>
                <Codeblock langauge="css">{`@import '@cmds/css-internal/index.scss';
@import '@cmds/css-global/dist/cmds.css';

@import '@cmds/banner/dist/component.css';`}</Codeblock>
                <p>Every component has a number of examples. Copy the code for the examples and paste it into your page, making any necessary edits.</p>
                <p>Check the Component API for any props that are required or that you might need. Many components have required props such as labels or titles; check that you have included all these. Tip: If something is required but you don’t want to show it on the component, there may be a prop to visually hide it.</p>
                <p>Note that you may need to run <code>yarn run build:css</code> in the monolith to build all the CSS.</p>
                <h2 className="doc-h2">How do I start building UI?</h2>
                <h3 className="doc-h3">Using Invision’s Inspect feature</h3>
                <p>If you are building from a design, ask the designer for access to the Invision link. There is an Inpsect feature (look for the code icon that looks like <code>&lt;/&gt;</code>) that can be very useful to see exact pixel values of spacing, font sizes and colors, and can help you choose the right CMDS features to use.</p>
                <h3 className="doc-h3">Writing CSS</h3>
                <p>You may need to write CSS for additional styles that are not covered by individual CMDS components. HTML/CSS requires that you use <a href="http://getbem.com/introduction/">BEM methodology</a> to name your CSS classes. CSS-Tricks has a <a href="https://css-tricks.com/bem-101/">BEM 101</a> article with some examples.</p>
                <h3 className="doc-h3">Page layout with CMDS Grid</h3>
                <p>We have a CSS class-based <a href="/#/grid">Grid</a> for laying out the foundation of a page and for internal parts of a page. Some examples of Grid usage are:</p>
                <ul>
                    <li>two column page layout: sidebar and content</li>
                    <li>single column page layout: content</li>
                    <li>card layout: 2 columns, 2 rows (4 items total)</li>
                    <li>card layout: 4 columns, as many items are repeated</li>
                </ul>
                <p>Oftentimes you may need to have a maximum width for a containing element. Use one of our <strong>Contained widths</strong> utilities in <a href="/#/layout">Layout</a>.</p>
                <p>Our Grid documentation includes examples to set up columns in a 12-column based grid (fixed widths), and a fluid grid that allows the grid columns to be flexible based on the content inside. You can use nested grids if required, and add appropriate gutters and adjust alignment of content. Although the Grid is class-based, we do not recommend putting additional classes on Grid items. Create a new element inside of a Grid item if you need to add your own CSS.</p>
                <h3 className="doc-h3">Using Spacing and Grouping on the page</h3>
                <Banner appearance="info" heading="Spacing is not at the latest version in the monolith">
                    At the time of writing (14 October 2019), the version of Spacing in the monolith is at v1.3.0. Make sure you refer to the correct documentation for versions older than 2.0.0 on the <a href="/#/spacing/">Spacing</a> page.
                </Banner>
                <p>Apply spacing around individual elements or components with the <a href="/#/spacing/">Spacing</a> component. You can also apply spacing between more than two elements, and the Spacing component can be nested as much as needed.</p>
                <Codeblock language="html">{`<Spacing outsideSize="medium">
    <Spacing childrenSize="small">
        <div>one</div>
        <div>
            <Spacing insideSize="small">
                <div>two</div>
            </Spacing>
        </div>
        <div>three</div>
        <div>four</div>
    </Spacing>
</Spacing>`}</Codeblock>
                <p>Also available in <a href="/#/layout">Layout</a> are <strong>Grouping</strong> utilities, which can be used to space out components in close proximity to each other, such as:</p>
                <ul>
                    <li>a button and text</li>
                    <li>an <a href="/#/icon">Icon</a> and text</li>
                    <li>an Icon and a link</li>
                    <li>text and a <a href="/#/lozenge">Lozenge</a></li>
                </ul>
                <Codeblock language="html">{`<div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
    <Button>Proceed</Button>
    <div>
        or <Button appearance="link-secondary">cancel</Button>
    </div>
</div>`}</Codeblock>
                <p>Components like <a href="/#/input/">Input</a> and <a href="/#/select">Select</a> have features that allow you to insert a Button with adequate spacing next to it. Before using the Grouping utilities, check that the components you’re using don’t already have this feature.</p>
                <h3 className="doc-h3">Applying colors</h3>
                <p>Only use colors from the <a href="/#/color/">Color</a> page; don’t use hex codes. Find the hex code that corresponds to the color variable, e.g. <code>$cmds-g-color-grey</code>.</p>
                <Codeblock language="css">{`color: $cmds-g-color-grey;`}</Codeblock>
                <h3 className="doc-h3">Applying font sizes</h3>
                <p>The <a href="/#/typography/">Typography</a> page contains variables for specific font sizes in pixels. When using the variables, use the <code>rem()</code> function in your CSS, which will convert the pixel value to rem. Only use values that are in our documentation.</p>
                <Codeblock language="css">{`font-size: rem($cmds-g-font-size--x-large);`}</Codeblock>
                <p>The page also contains pre-set styles for headings. Use the CSS <strong>class</strong> to apply the heading style to the HTML element. The CSS classes are also available for font size and font weight. You can use two classes on an element if required.</p>
                <Codeblock language="html">{`<div className="cmds-font-size--x-large cmds-font-weight--medium">Campaign Monitor</div>`}</Codeblock>
                <p>If you require additional styles such as a color change, or a class is not available for your more custom requirement, we recommend adding an appropriate class name and writing CSS with the correct variables.</p>
                <Codeblock language="css">{`.c-campaign-name {
    color: $cmds-g-color-dark-grey;
    font-size: rem($cmds-g-font-size--x-large);
    font-weight: $cmds-g-font-weight-bold; // this value is from legacy
}`}</Codeblock>
                <h3 className="doc-h3">Legacy colors, font sizes and components</h3>
                <p>Some features of our design system are still documented but labelled as legacy. This means that there is an intention to phase these features out, but they may still be in use. The main reason is improvements in functionality and increased design consistency.</p>
                <p>As a general rule, use legacy features as a last resort if there is no updated alternative.</p>
                <Divider spacing="large" />
                <h2 className="doc-h2">FAQ</h2>
                <h3 className="doc-h3">The component in the provided design is different from what is in CMDS.</h3>
                <p>Let us know in the <strong>#ui-cm</strong> Slack channel. We’ll take things from there. We will discuss with the designer, and give you a solution. If you are blocked, use the version of the component in the design system for the time being. Don’t take it upon yourself to write CSS for the provided design.</p>
                <h3 className="doc-h3">The component I want does not exist in CMDS.</h3>
                <p>We will help you build a bespoke version for your project, or we may build the component in the design system and let you know when it’s ready (which depends on whether the component is going to be commonly used in other projects). This is the decision of the UI Services team.</p>
                <h3 className="doc-h3">The component I’m using does not look right in [some browser].</h3>
                <p>Don’t try to fix the problem. Accept basic, small browser differences, e.g. a slight difference in line height across different browsers; certain browsers having native features showing in the UI – this is a rule in the CSS crew style guide. Report any issues where a component actually looks broken or does not function as expected.</p>
                <h2 className="doc-h2">Need more help?</h2>
                <h3 className="doc-h3">Stay informed</h3>
                <p>The <a href="/#/status/">Component status</a> page contains an overview of all CMDS components and their current versions.</p>
                <p>We post regular updates in the <strong>#ui-cm</strong> channel in Slack. We’re also opening to receiving questions, suggestions, or if you need any help!</p>
                <h3 className="doc-h3">CSS Guide</h3>
                <p>We have a <a href="https://cssguide.campmon.com/#/">CSS Guide</a> to explain basic CSS concepts like positioning and specificity. If there are any suggestions you have for adding to the guide, let us know! The guide is separate from CMDS – it’s specifically for CSS concepts that can help you when it comes to building UI.</p>
                <h3 className="doc-h3">Other helpful resources</h3>
                <p>We highly recommend <a href="https://developer.mozilla.org/en-US/">MDN for HTML and CSS documentation</a>, and the <a href="https://reactjs.org/docs/getting-started.html">React JS docs</a> for getting familiar with React.</p>
            </div>
        </div>
    );
}

export {GettingStarted};
