import React from 'react';
import {LayoutExample} from '../Layout/LayoutExample';
import {Spacing} from '@cmds/spacing';
import {LayoutPageTitle} from '../Layout/LayoutPageTitle';
import {LayoutPagePrimaryButton} from '../Layout/LayoutPagePrimaryButton';
import {LayoutCardItem} from '../Layout/LayoutCardItem';

const VisualLayoutTextContent = () => {
    return (
        <React.Fragment>
            <div className="cmds-docs-css-library-example-grid cmds-docs-css-library-example-grid--3-col">
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Break word</h3>
                    <div className="cmds-docs-css-library-example">
                        <Spacing inside="base">
                            <div className="cmds-g-break-word">
                                Donaudampfschifffahrtselektrizitätenhauptbetriebswerk
                            </div>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Line clamp: 2 lines</h3>
                    <div className="cmds-docs-css-library-example">
                        <Spacing inside="base">
                            <div className="cmds-g-line-clamp">
                                CSS classes for layout, typography, visibility and positioning to help maintain
                                consistency and save time.
                            </div>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-docs-css-library-example-wrapper">
                    <h3>Line clamp: 1 line</h3>
                    <div className="cmds-docs-css-library-example">
                        <Spacing inside="base">
                            <div className="cmds-g-single-line-clamp">
                                CSS classes for layout, typography, visibility and positioning to help maintain
                                consistency and save time.
                            </div>
                        </Spacing>
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
};

export {VisualLayoutTextContent};
