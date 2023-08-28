import React, {useEffect} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {globalThemeData} from '../../../data/globalThemeData';
import {CopyButton} from '../../../components/CopyButton';
import {
    globalTokens,
} from '@cmds/css-internal';
const Theming = () => {

    useEffect(() => {
        document.title = 'CMDS Website | Theming';
    }, []);

    const globalThemeColors = globalTokens.filter((token) => {
        return token.category === 'Color' && token.hidden === false;
    }).map(({displayProperty, actualvalue, id, value, description}) => {

        const customProperty = `--${id.slice(1)}`;

        return {
            customProperty,
            displayProperty,
            actualvalue,
            id,
            value,
            description,
        }
    });

    return (
        <div>
            <PageHeading
                title="Theming"
                introduction="CMDS is designed to be customisable within a set of constraints. A theme is a set of custom properties defined in the CMDS CSS API."
            />
            <div style={{marginTop: '48px'}}>

                <div className="cmds-docs-typography">

                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">When to use</h2>}
                    id="theme-scenarios"
                    />
                    <p>We've designed theming in CMDS to cater to application-wide changes. This is not for the introduction of individual inconsistent variance in the library.</p>
                    <p>Scenarios that would make sense might be a company re-brand, or the introduction of light/dark mode themes. Applying theming individually to introduce variance would be counter to this goal and make it harder to achieve.</p>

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

                    <div className="c-props-table" style={{marginBottom: '2rem'}}>
                            <Table>
                                <thead>
                                    <tr>
                                        <Th scope="col" width="30%">
                                            Globally set values
                                        </Th>
                                        <Th scope="col" width="65%">
                                            Property name
                                        </Th>
                                    </tr>
                                </thead>
                                <tbody>
                                {globalThemeColors.concat().sort((a, b) => {
                    return b.id.localeCompare(a.id);
                   }).map(({value, id, customProperty, description}) => {
                    return (
                        <Tr key={id}>
                            <Td verticalAlign="middle" textAlign="left">
                                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                    <div>
                                        <div
                                            className="cmds-docs-variables-table-swatch"
                                            style={{backgroundColor: `var(${customProperty})`}}></div>
                                    </div>
                                    <div>
                                        {description}
                                    </div>
                                </div>
                            </Td>
                            <Td verticalAlign="middle" textAlign="left">
                                <CopyButton><code>{customProperty}</code></CopyButton>
                            </Td>
                        </Tr>)
                        })}
                    </tbody>
                </Table>
                <p>
                    In order to maintain maximum control over individual component theming, each component has some theming that is specific. See the 'theming' tab on each component for details.
                 </p>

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

                        {/* TODO: sample theme */}
                    </div>
                </div>
            </div>

        </div>
        </div>
    )
}

export {Theming};