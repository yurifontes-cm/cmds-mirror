import React from 'react';
import {Spacing} from '../../../components/Spacing';
import {LayoutExample} from '../Layout/LayoutExample';

import buttonExample from './images/FocusButtonExample.png';
import anchorExample from './images/FocusAnchorExample.png';

import './VisualLayoutFocus.scss';

const VisualLayoutFocus = () => {
    return (
        <React.Fragment>
            <h3>Focus</h3>
            <LayoutExample>
                <Spacing inside="24">
                    <img
                        className="c-focus-example-image"
                        src={buttonExample}
                        alt="Button is focused with a blue rectangle around it"
                    />
                    <img
                        className="c-focus-example-image"
                        src={anchorExample}
                        alt="Anchor is focused with a blue rectangle around it"
                    />
                </Spacing>
            </LayoutExample>

            <div className="cmds-docs-css-library-example-grid cmds-docs-css-library-example-grid--2-col">
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Interactive focus</h3>
                    <LayoutExample>
                        <Spacing inside="24">
                            <div className="cmds-g-layout-grouping">
                                <button className="cmds-focus-button">Example button</button>
                                <a href="" className="cmds-focus-anchor">
                                    Example anchor
                                </a>
                            </div>
                        </Spacing>
                    </LayoutExample>
                </div>

                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Interactive different background</h3>
                    <LayoutExample>
                        <div
                            style={{
                                background: '#e9ebef',
                                '--cmds-interface-focus-button-parent-background-color': '#e9ebef',
                            }}>
                            <Spacing inside="24">
                                <div className="cmds-g-layout-grouping">
                                    <button className="cmds-focus-button">Example button</button>
                                    <a href="" className="cmds-focus-anchor">
                                        Example anchor
                                    </a>
                                </div>
                            </Spacing>
                        </div>
                    </LayoutExample>
                </div>
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Interactive button with box-shadow border and border radius</h3>
                    <LayoutExample>
                        <Spacing inside="24">
                            <div className="cmds-g-layout-grouping">
                                <button className="cmds-focus-button c-border-button-focus-example">
                                    Example button
                                </button>
                            </div>
                        </Spacing>
                    </LayoutExample>
                </div>
            </div>
        </React.Fragment>
    );
};

export {VisualLayoutFocus};
