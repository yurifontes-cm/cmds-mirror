import React from 'react';
import {PageHeading} from '../../components/PageHeading';
import {Alert} from '../../components/Alert';
import {UsagePanel} from '../../components/UsagePanel';


const Capitalization = () => {
    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading title="Capitalization" introduction="Use sentence case everywhere, including headings, buttons, navigation, menu items and regular copy. This includes features found within Campaign Monitor. When in doubt, don’t capitalize." />
            <div className="cmds-docs-stage-content-block">
                <p>There are only a few situations where sentence case isn&rsquo;t used:</p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">Positions and departments (further detail below)</li>
                    <li className="cmds-docs-writing-list__item"><a href="/#/writing/brands-companies-products">Brands, companies, and products</a></li>
                    <li className="cmds-docs-writing-list__item">
                        The title for a piece of work. For this, you should use title case.
                        For example, &ldquo;The Wind in the Willows&rdquo;, or &ldquo;Don&rsquo;t
                        Be a Menace to South Central While Drinking Your Juice in the Hood&rdquo;.
                    </li>
                </ul>
            </div>
            <Alert>
                Certain UI elements may use all caps for the sake of readability. This is controlled by the CMDS element style, and copy should still be written in sentence case.
            </Alert>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Import subscribers
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Import Subscribers
                </UsagePanel>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Create journey
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Create Journey
                </UsagePanel>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Open the email builder.
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Open the Email Builder.
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Positions and departments</h2>
                <p>
                    Positions and departments are spelled in title case.
                    If you need to add the word &ldquo;team&rdquo; or &ldquo;department&rdquo;, they are spelled lower case.
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    The Full Stack Developer is part of the Engineering team.
                </UsagePanel>
                <UsagePanel type="incorrect">
                    The full stack developer is part of the Engineering Team.
                </UsagePanel>
            </div>
        </div>
    )
}

export {Capitalization};