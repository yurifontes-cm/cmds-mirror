import React, {useEffect} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';
import {FileTextIcon} from '@cmds/icon';

import './Tooltips.scss';

const Tooltips = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Tooltips`;
    }, []);
    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Tooltips"
                introduction="A tooltip is an descriptive element that appears on hover, focus, or click of another element."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Tooltips should only contain brief text for clarification purposes. It should not be relied on
                        to explain a feature where a help doc would be more appropriate.
                    </p>
                    <p>
                        All tooltips appear after the user has taken an action. Tooltips remain on screen until it
                        looses hover, focus, or is clicked again depending on the action to activate.
                    </p>
                    <p>
                        If a tooltip has a link in it, it must be activated by a click.
                        Tooltips that are activated on hover should also be activated on focus for keyboard users.
                    </p>
                    <p>
                        All tooltips should go up unless there is not enough space due to overflow or browser height. In
                        those case the tooltip should go down or to the side. For click based tooltips, you can
                        calculate the most appropriate direction. Hover/focus based tooltips should not use calculation
                        to determine position as it would affect performance.
                    </p>
                    <p>
                        Tooltips are not designed for touch devices, so avoid relying on them for mobile focused
                        screens.
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Tooltip (light tooltip)</h2>}
                        id="light-tooltip"
                    />
                    <p>Light tooltip is used for larger amounts of descriptive text. This tooltip style should be used if
                    the tooltip text contains a link.</p>
                </div>
                <figure id="light-tooltip">
                    <div
                        style={{
                            alignItems: 'center',
                            display: 'flex',
                            justifyContent: 'center',
                            padding: '2rem 0',
                        }}>
                        <div
                            style={{
                                background: '#fff',
                                border: '1px solid #d2d7df',
                                borderRadius: '3px',
                                color: '#434d5d',
                                fontSize: '14px',
                                lineHeight: '1.6',
                                padding: '1rem',
                                position: 'relative',
                                margin: '1rem',
                                textAlign: 'left',
                                textTransform: 'none',
                                width: '16rem',
                            }}>
                            <span className="c-tooltips-patterns__tooltip-arrow"></span>
                            <div style={{marginBottom: '16px'}}>Compares the number of unique opens to emails delivered.</div>
                            <div>Open rates are only estimates. <div style={{color: 'var(--cmds-docs-ui-pattern-link)', textDecoration: 'underline'}}>Learn more</div></div>
                        </div>
                    </div>
                    <figcaption>An example of a tooltip triggered on click</figcaption>
                </figure>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/tooltip?type=tooltip">tooltips</Link>:
                    </p>
                    <ul>
                        <li>a user clicks on an info icon button to get more information</li>
                        <li>
                            a user wants to see the full date time of a scheduled/sent regular, TSZ, or STO campaign and
                            so hovers over the shortened date
                        </li>
                        <li>
                            a user clicks on an subscribers lozenge in the workflow builder to check how many
                            subscribers are in a delay and to access learn more link
                        </li>
                    </ul>
                </div>
            </div>

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Infotip (dark tooltip)</h2>}
                        id="dark-tooltip"
                    />
                    <p>Infotips are used for hinting, and helping the user identify a button.</p>
                    <p>Infotips are for hover and focus interaction modes.</p>
                </div>
                <figure id="light-tooltip">
                    <div
                        style={{
                            alignItems: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            padding: '2rem 0',
                        }}>
                        <div
                            style={{
                                background: '#1e2d37',
                                border: '1px solid #1e2d37',
                                borderRadius: '3px',
                                color: '#fff',
                                fontSize: '14px',
                                padding: '8px 12px',
                                position: 'relative',
                                textAlign: 'left',
                                textTransform: 'none',
                                width: 'auto',
                            }}>
                            <span
                                className="c-tooltips-patterns__tooltip-arrow"
                                style={{
                                    ['--c-tooltip-patterns-tooltip-arrow-background']: '#1e2d37',
                                    ['--c-tooltip-patterns-tooltip-arrow-border']: '#1e2d37'
                                }}></span>
                            <div>Manage plain text version</div>
                        </div>
                        <div style={{border: '1px solid #d2d7df', borderRadius:'3px', color: 'var(--cmds-g-color-text-primary)', marginTop: '16px', padding: '8px'}}>
                            <FileTextIcon size="base" />
                        </div>
                    </div>
                    <figcaption>An example of a tooltip that appears on hover</figcaption>
                </figure>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/tooltip?type=infotip">infotips</Link>:
                    </p>
                    <ul>
                        <li>a user hovers over a custom dialog icon button to determine what it is</li>
                        <li>a user hovers of the AB campaign toggle to check what it is</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export {Tooltips};
