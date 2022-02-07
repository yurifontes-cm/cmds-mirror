import React from 'react';
import {Spacing} from '../../../components/Spacing';
import {LayoutExample} from '../Layout/LayoutExample';
import {LayoutPageTitle} from '../Layout/LayoutPageTitle';
import {LayoutPagePrimaryButton} from '../Layout/LayoutPagePrimaryButton';
import {LayoutCardItem} from '../Layout/LayoutCardItem';

const VisualLayoutTextContent = () => {
    return (
        <React.Fragment>
            <div className="cmds-docs-css-library-example-grid cmds-docs-css-library-example-grid--2-col">
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Break word</h3>
                    <div className="cmds-docs-css-library-example">
                        <Spacing inside="24">
                            <div className="cmds-g-break-word">
                                Donaudampfschifffahrtselektrizitätenhauptbetriebswerk
                            </div>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Line clamp: 2 lines</h3>
                    <div className="cmds-docs-css-library-example">
                        <Spacing inside="24">
                            <div className="cmds-g-line-clamp">
                                Campaign Monitor is approachable, professional, and friendly, with a can-do attitude. We’re here to help people get the job done quickly, make tricky jobs easy, and make sure they’re never stuck at a dead end.
                            </div>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Line clamp: 1 line</h3>
                    <div className="cmds-docs-css-library-example">
                        <Spacing inside="24">
                            <div className="cmds-g-single-line-clamp">
                                The Dialog is designed to be a fully flexible modal implementation giving you control over anything that is used within the content area, and the size of the Dialog itself.
                            </div>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Truncate</h3>
                    <div className="cmds-docs-css-library-example">
                        <Spacing inside="24">
                            <div className="cmds-g-truncate">
                                The Dialog is designed to be a fully flexible modal implementation giving you control over anything that is used within the content area, and the size of the Dialog itself.
                            </div>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Truncate 1 line in multi-line text</h3>
                    <div className="cmds-docs-css-library-example">
                        <Spacing inside="24">
                            <div style={{maxWidth: '400px'}}>
                                Good afternoon
                                <div className="cmds-g-truncate">
                                    userinterfaceengineers+chrisryangeorgiesam@campaignmonitor.com
                                </div>
                                it’s a great day to be visiting
                                the CSS library in our Campaign
                                Monitor design system 🌞
                            </div>
                        </Spacing>
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
};

export {VisualLayoutTextContent};
