import React, {useEffect} from 'react';
import {Spacing as DocsSpacing} from '../../../components/Spacing';
import {PageHeading} from '../../../components/PageHeading';
import {CodeSample} from '../../../components/CodeSample';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {globalThemeData} from '../../../data/globalThemeData';

const Theming = () => {

    useEffect(() => {
        document.title = 'CMDS Website | Theming';
    }, []);

    return (
        <div>
            <PageHeading
                title="Theming"
                introduction="CMDS is designed to be customizable within a set of constraints. A theme is a set of custom properties defined in the CMDS CSS API."
            />
            <div style={{marginTop: '48px'}}>

                <div className="cmds-docs-typography">

                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">When to use</h2>}
                    id="theme-scenarios"
                    />
                    <p>Theming has been designed in CMDS to cater to application-wide changes. This is not for the introduction of individual inconsistent variance in the library.</p>
                    <p>Scenarios that would make sense might be a company re-brand, or the introduction of light/dark mode themes. Applying theming individually to introduce variance, would be counter to this goal and make it harder to achieve.</p>

                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">CSS Custom property API</h2>}
                    id="css-custom-property-api"
                    />
                    <p>Theming is achieved through CSS custom properties. We chose this because it allows us the best compatibility between legacy and modern applications and doesn't tie theming to any particular framework.</p>

                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Global custom properties</h2>}
                        id="global-properties"
                    />
                    <p>
                        CMDS has a set of global theme properties which typically define common elements throughout the application such as base background colour, text colour, and link colour.
                    </p>

                   {globalThemeData.concat().sort((a, b) => {
                    return a.value.localeCompare(b.value);
                   }).map((themeProperty) => {
                    return (
                        <div key={themeProperty.value}>{themeProperty.value}</div>
                    )
                   })}

                    <p>
                    In order to maintain maximum control over individual component theming, each component has some theming that is specific.
                    </p>

                    <p>Local theme table</p>
                    <div className="cmds-docs-typography">

                        <h2>Detecting the user's theming preference</h2>
                        <p>
                            We don't assume the user's light/dark mode preference, this should be done at the application level. When applying themes try to:
                        </p>
                        <ul>
                            <li>Allow the user to override themes with settings.</li>
                            <li>Save the preferences so they can reload the same preference.</li>
                            <li>Check for the media query `prefers-color-scheme`</li>
                        </ul>

                        <h2>Sample theme</h2>
                        <p>Sample theme</p>
                    </div>
                </div>
            </div>

        </div>
    )
}

export {Theming};