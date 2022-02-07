import React from 'react';
import {Spacing} from '../../../components/Spacing';
import {LayoutExample} from '../Layout/LayoutExample';
import {LayoutPageTitle} from '../Layout/LayoutPageTitle';
import {LayoutPagePrimaryButton} from '../Layout/LayoutPagePrimaryButton';
import {LayoutCardItem} from '../Layout/LayoutCardItem';

const VisualLayoutPositioning = () => {
    return (
        <React.Fragment>
            <h3>Positioning example</h3>
            <p>
                Every element in the box is a child of the same parent, that has <code>position: relative</code> set.
            </p>
            <LayoutExample>
                <Spacing inside="24" between="24">
                    <div style={{position: 'relative', height: '500px'}}>
                        <div
                            className="cmds-g-position-top-left"
                            style={{
                                backgroundColor: 'mistyrose',
                                borderRadius: 'var(--cmds-docs-border-radius-round)',
                                padding: 'var(--cmds-docs-spacing-16)',
                                textAlign: 'center',
                                width: '180px',
                            }}>
                            top left
                        </div>
                        <div
                            className="cmds-g-position-top-right"
                            style={{
                                backgroundColor: 'antiquewhite',
                                borderRadius: 'var(--cmds-docs-border-radius-round)',
                                padding: 'var(--cmds-docs-spacing-16)',
                                textAlign: 'center',
                                width: '180px',
                            }}>
                            top right
                        </div>
                        <div
                            className="cmds-g-position-bottom-right"
                            style={{
                                backgroundColor: 'lemonchiffon',
                                borderRadius: 'var(--cmds-docs-border-radius-round)',
                                padding: 'var(--cmds-docs-spacing-16)',
                                textAlign: 'center',
                                width: '180px',
                            }}>
                            bottom right
                        </div>
                        <div
                            className="cmds-g-position-bottom-left"
                            style={{
                                backgroundColor: 'aliceblue',
                                borderRadius: 'var(--cmds-docs-border-radius-round)',
                                padding: 'var(--cmds-docs-spacing-16)',
                                textAlign: 'center',
                                width: '180px',
                            }}>
                            bottom left
                        </div>
                        <div
                            className="cmds-g-position-bottom-center"
                            style={{
                                backgroundColor: '#e1f5d3',
                                borderRadius: 'var(--cmds-docs-border-radius-round)',
                                padding: 'var(--cmds-docs-spacing-16)',
                                textAlign: 'center',
                                width: '180px',
                            }}>
                            bottom center
                        </div>
                        <div
                            className="cmds-g-position-top-center"
                            style={{
                                backgroundColor: 'whitesmoke',
                                borderRadius: 'var(--cmds-docs-border-radius-round)',
                                padding: 'var(--cmds-docs-spacing-16)',
                                textAlign: 'center',
                                width: '180px',
                            }}>
                            top center
                        </div>
                        <div
                            className="cmds-g-position-center-right"
                            style={{
                                backgroundColor: 'lavenderblush',
                                borderRadius: 'var(--cmds-docs-border-radius-round)',
                                padding: 'var(--cmds-docs-spacing-16)',
                                textAlign: 'center',
                                width: '180px',
                            }}>
                            center right
                        </div>
                        <div
                            className="cmds-g-position-center-left"
                            style={{
                                backgroundColor: 'lavender',
                                borderRadius: 'var(--cmds-docs-border-radius-round)',
                                padding: 'var(--cmds-docs-spacing-16)',
                                textAlign: 'center',
                                width: '180px',
                            }}>
                            center left
                        </div>
                    </div>
                </Spacing>
            </LayoutExample>
        </React.Fragment>
    );
};

export {VisualLayoutPositioning};
