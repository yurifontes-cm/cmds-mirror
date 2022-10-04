import React, {useEffect} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Link} from 'react-router-dom';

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
                        All tooltips appear after the user has taken an action. Tooltips remain on screen until it
                        looses hover, focus, or is clicked again depending on the action to activate.
                    </p>
                    <p>
                        All tooltips should go up unless there is not enough space due to overflow or browser height. In
                        those case the tooltip should go down or to the side. For click based tooltips, you can
                        calculate the most appropriate direction. Hover/focus based tooltips should not use calculation
                        to determine position as it would affect performance.
                    </p>
                    <p>Tooltips that are activated on hover should also be activated on focus for keyboard users.</p>
                    <p>
                        Tooltips are not designed for touch devices, so avoid relying on them for mobile focused
                        screens.{' '}
                    </p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Tooltip (light tooltip)</h2>}
                        id="light-tooltip"
                    />
                    <p>Light tooltip is used for larger amounts of descriptive text.</p>
                </div>
                <div
                    style={{
                        alignItems: 'center',
                        background: 'rgb(189, 189, 203)',
                        display: 'flex',
                        justifyContent: 'center',
                    }}>
                    <div
                        style={{
                            background: '#fff',
                            border: '1px solid #434d5d',
                            borderRadius: '2px',
                            color: '#434d5d',
                            fontSize: '1rem',
                            padding: '1rem',
                            position: 'relative',
                            margin: '1rem',
                            textAlign: 'left',
                            textTransform: 'none',
                            width: '16.75rem',
                        }}>
                        <span className="c-tooltips-patterns__tooltip-arrow"></span>
                        <div>
                            This is a descriptive tooltip. We have much information here.{' '}
                            <a href="www.google.com">Google link</a>.
                        </div>
                    </div>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/tooltip?appearance=light">tooltips</Link>:
                    </p>
                    <ul>
                        <li>a user clicks on an info icon button to get more information</li>
                        <li>
                            a user wants to see the full date time of a scheduled/sent regular, tsz, or sto campaign and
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
                    <p>Infotips are usually for hover and focus interaction modes</p>
                </div>
                <div
                    style={{
                        alignItems: 'center',
                        background: 'rgb(189, 189, 203)',
                        display: 'flex',
                        justifyContent: 'center',
                    }}>
                    <div
                        style={{
                            background: '#434d5d',
                            border: '1px solid #434d5d',
                            borderRadius: '2px',
                            color: '#fff',
                            fontSize: '1rem',
                            padding: '1rem',
                            position: 'relative',
                            margin: '1rem',
                            textAlign: 'left',
                            textTransform: 'none',
                            width: 'auto',
                        }}>
                        <span
                            className="c-tooltips-patterns__tooltip-arrow"
                            style={{['--c-tooltip-patterns-tooltip-arrow-background']: '#434d5d'}}></span>
                        <div>Print preview</div>
                    </div>
                </div>
            </div>
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <p>
                        Examples of <Link to="/components/tooltip?appearance=dark">infotips</Link>:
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
