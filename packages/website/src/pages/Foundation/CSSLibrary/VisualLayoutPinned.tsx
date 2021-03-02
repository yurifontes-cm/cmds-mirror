import React from 'react';
import {LayoutExample} from '../Layout/LayoutExample';
import {Spacing} from '@cmds/spacing';
import {LayoutPageTitle} from '../Layout/LayoutPageTitle';
import {LayoutPagePrimaryButton} from '../Layout/LayoutPagePrimaryButton';
import {LayoutCardItem} from '../Layout/LayoutCardItem';

const VisualLayoutPinned = () => {
    return (
        <React.Fragment>
            <h3>Pinned layout: 2 items</h3>
            <LayoutExample>
                <Spacing inside="base">
                    <div className="cmds-g-layout-pinned">
                        <LayoutPageTitle />
                        <LayoutPagePrimaryButton />
                    </div>
                </Spacing>
            </LayoutExample>
            <h3>Pinned layout: 3 items</h3>
            <LayoutExample>
                <Spacing inside="base">
                    <div className="cmds-g-layout-pinned">
                        <LayoutPageTitle />
                        <div className="cmds-docs-css-library-icon"></div>
                        <LayoutPagePrimaryButton />
                    </div>
                </Spacing>
            </LayoutExample>
        </React.Fragment>
    );
};

export {VisualLayoutPinned};
