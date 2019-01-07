import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { SkeletonLoader } from '../src/index.js';
import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('SkeletonLoader', module)
    .add('default (single item/row)', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-skeleton-loader__item" />
                </div>
            </div>
        </SkeletonLoader>
    ))
    .add('two rows', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-skeleton-loader__item" />
                    <div className="cmds-skeleton-loader__item" />
                </div>
            </div>
        </SkeletonLoader>
    ))
    .add('multiple rows with spacing', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-spacing--outer-x-large">
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                    <div className="cmds-skeleton-loader__item" />
                    <div className="cmds-spacing--outer-x-large">
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                    <div className="cmds-skeleton-loader__item" />
                </div>
            </div>
        </SkeletonLoader>
    ))
    .add('row with 20% width', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '20%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                </div>
            </div>
        </SkeletonLoader>
    ))
    .add('row with 50% width', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '50%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                </div>
            </div>
        </SkeletonLoader>
    ))
    .add('multiple rows with varying widths', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '20%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '40%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '60%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '20%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '40%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '60%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                </div>
            </div>
        </SkeletonLoader>
    ))
    .add('multi-section', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-spacing--outer-x-large">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '40%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                </div>
            </div>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-spacing--outer-x-large">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '40%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                </div>
            </div>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-spacing--outer-x-large">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '40%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                </div>
            </div>
        </SkeletonLoader>
    ))
    .add('no divider between two sections', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-spacing--outer-x-large">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '40%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                </div>
            </div>
            <div className="cmds-skeleton-loader__section">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-spacing--outer-x-large">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__item">
                        <div style={{width: '40%'}} />
                        <div className="cmds-skeleton-loader__item-mask" />
                    </div>
                </div>
            </div>
        </SkeletonLoader>
    ))
    .add('multiple masks', () => (
        <SkeletonLoader>
            <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
                <div className="cmds-skeleton-loader__block">
                    <div className="cmds-skeleton-loader__item cmds-skeleton-loader__item--multi-masks">
                        <div style={{width: '32%'}} />
                        <div
                            className="cmds-skeleton-loader__item-mask"
                            style={{marginRight: '8%'}}
                        />
                        <div
                            className="cmds-skeleton-loader__item-mask"
                            style={{marginRight: '8%'}}
                        />
                        <div
                            className="cmds-skeleton-loader__item-mask"
                            style={{marginRight: '8%'}}
                        />
                        <div
                            className="cmds-skeleton-loader__item-mask"
                            style={{marginRight: '8%'}}
                        />
                        <div
                            className="cmds-skeleton-loader__item-mask"
                            style={{marginRight: '8%'}}
                        />
                        <div
                            className="cmds-skeleton-loader__item-mask"
                            style={{marginRight: '8%'}}
                        />
                    </div>
                </div>
            </div>
        </SkeletonLoader>
    ));