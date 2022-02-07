import React from 'react';
import {Spacing} from '../../../components/Spacing';
import {LayoutExample} from '../Layout/LayoutExample';
import {LayoutPageTitle} from '../Layout/LayoutPageTitle';
import {LayoutPagePrimaryButton} from '../Layout/LayoutPagePrimaryButton';
import {LayoutCardItem} from '../Layout/LayoutCardItem';

const VisualLayoutGrouping = () => {
    return (
        <React.Fragment>
            <h3>Layout grouping</h3>
            <LayoutExample>
                <Spacing inside="24" between="24">
                    <div className="cmds-g-layout-grouping">
                        <div className="cmds-docs-css-library-icon cmds-docs-css-library-icon--square"></div>
                        <div className="cmds-docs-css-library-icon"></div>
                        <div>Supplementary text</div>
                    </div>
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                        <LayoutPagePrimaryButton />
                        <div>Supplementary text</div>
                    </div>
                </Spacing>
            </LayoutExample>
            <h3>Layout grouping: Small</h3>
            <LayoutExample>
                <Spacing inside="24" between="24">
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                        <div className="cmds-docs-css-library-icon cmds-docs-css-library-icon--square"></div>
                        <div className="cmds-docs-css-library-icon"></div>
                        <div>Supplementary text</div>
                    </div>
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                        <LayoutPagePrimaryButton />
                        <div>Supplementary text</div>
                    </div>
                </Spacing>
            </LayoutExample>
            <h3>Layout grouping: Tiny</h3>
            <LayoutExample>
                <Spacing inside="24" between="24">
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                        <div className="cmds-docs-css-library-icon cmds-docs-css-library-icon--square"></div>
                        <div className="cmds-docs-css-library-icon"></div>
                        <div>Supplementary text</div>
                    </div>
                    <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                        <LayoutPagePrimaryButton />
                        <div>Supplementary text</div>
                    </div>
                </Spacing>
            </LayoutExample>
        </React.Fragment>
    );
};

export {VisualLayoutGrouping};
