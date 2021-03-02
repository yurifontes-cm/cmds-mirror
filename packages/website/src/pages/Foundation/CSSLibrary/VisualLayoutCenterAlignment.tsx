import React from 'react';
import {LayoutExample} from '../Layout/LayoutExample';
import {Spacing} from '@cmds/spacing';
import {LayoutPageTitle} from '../Layout/LayoutPageTitle';
import {LayoutPagePrimaryButton} from '../Layout/LayoutPagePrimaryButton';
import {LayoutCardItem} from '../Layout/LayoutCardItem';

const VisualLayoutCenterAlignment = () => {
    return (
        <React.Fragment>
            <h3>Vertically centered</h3>
            <LayoutExample>
                <Spacing inside="base">
                    <div className="cmds-g-layout-vertical-center">
                        <div style={{marginRight: '24px', width: '200px'}}>
                            <LayoutCardItem />
                        </div>
                        <div>
                            <Spacing bottom="medium">
                                <LayoutPageTitle />
                            </Spacing>
                            <LayoutPagePrimaryButton />
                        </div>
                    </div>
                </Spacing>
            </LayoutExample>
            <h3>Horizontally centered</h3>
            <LayoutExample>
                <Spacing inside="base">
                    <div className="cmds-g-layout-horizontal-center">
                        <div style={{display: 'flex', flexDirection: 'column'}}>
                            <LayoutPageTitle />
                            <Spacing top="medium">
                                <div style={{width: '400px'}}>
                                    <LayoutCardItem />
                                </div>
                            </Spacing>
                        </div>
                    </div>
                </Spacing>
            </LayoutExample>
        </React.Fragment>
    );
};

export {VisualLayoutCenterAlignment};
