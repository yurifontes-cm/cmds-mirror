import React, {useEffect, useState} from 'react';
import {Spacing} from '../../../components/Spacing';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {PageHeading} from '../../../components/PageHeading';
import {Link} from 'react-router-dom';

// no op test build

const GetStarted = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Get started';
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Get started"
                introduction="This website explains the design specifications and use of the CMDS component library for designers and developers building UI for Campaign Monitor."
            />
            <div className="cmds-docs-typography cmds-docs-constrained-column">
                <Spacing between="16">
                    <p>
                        The website is divided into several sections:
                    </p>
                    <ul>
                        <li><strong>Foundation</strong>: Principles that the system is built on, including typography and colour, and markup and helpers for backward compatibility and areas not supported by the components in the library</li>
                        <li><strong>UI Patterns</strong>: Detailed information about behaviour, interaction, and expectation of UI elements in context</li>
                        <li><strong>Writing</strong>: Guidelines for voice and tone, formatting of numbers and text, punctuation, and words to avoid</li>
                    </ul>
                </Spacing>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Components</h2>}
                    id="components"
                />
                <Spacing between="16">
                    <p>Component pages start with a brief description of the component and a visual preview. These are followed by guidelines on correct component usage, and a tabbed section with more details.</p>
                    <p>The tabbed section contains several different areas:</p>
                    <ul>
                        <li>Interactive examples with sample code</li>
                        <li>Interaction details (for components with complex interactions)</li>
                        <li>Technical specifications with component API, CSS custom properties, installation details, QA hooks, and changelog</li>
                        <li>Design specifications with details on visual elements and values</li>
                        <li>Theming with CSS custom properties</li>
                    </ul>
                </Spacing>
                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Legacy applications</h2>}
                    id="legacy-apps"
                />
                <Spacing between="16">
                    <p>A CSS-specific version of the library has been created to be interoperable with legacy apps and can be found within <Link to="/foundation/global-components">Component markup</Link>.</p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Installing the library</h2>}
                        id="installing-library"
                    />
                    <p>The key dependency of all CMDS components is <code>css-global</code> which contains a reset and base styling. This package can be installed with the command:</p>
                    <code>yarn add @cmds/css-global</code>
                    <p>Import this file into your CSS:</p>
                    <code>@import '@cmds/css-global/dist/cmds.css';</code>
                    <p>Each component is an individual npm package, which contains a CSS file and a typescript definition file. Further installation details can be found in the technical tab of any component (below its type definitions).</p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Browser compatibility</h2>}
                        id="browser-compatibility"
                    />
                    <p>We build and test in the two most recent versions of the following browsers:</p>
                    <ul>
                        <li>Firefox</li>
                        <li>Google Chrome</li>
                        <li>Safari</li>
                        <li>Microsoft Edge</li>
                    </ul>
                </Spacing>
            </div>
        </div>
    );
};

export {GetStarted};
