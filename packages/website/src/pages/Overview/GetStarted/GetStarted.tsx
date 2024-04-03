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
            </div>
        </div>
    );
};

export {GetStarted};
