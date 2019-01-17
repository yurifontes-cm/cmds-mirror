import React, {Component} from 'react';
import {SkeletonLoader} from '../src';

const examples = [
    {
        name: 'Default',
        component: () => (
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                </div>
            </SkeletonLoader>
        )
    },
    {
        name: 'Two rows',
        component: () => (
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                </div>
            </SkeletonLoader>
        )
    },
    {
        name: 'Multiple rows with spacing',
        component: () => (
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
        )
    },
    {
        name: 'Row with 20 percent width',
        component: () => (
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
        )
    },
    {
        name: 'Row with 50 percent width',
        component: () => (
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
        )
    },
    {
        name: 'Multiple rows varying width',
        component: () => (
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
        )
    },
    {
        name: 'Multi-section',
        component: () => (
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
        )
    },
    {
        name: 'No divider',
        component: () => (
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
        )
    },
    {
        name: 'Multiple masks',
        component: () => (
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item cmds-skeleton-loader__item--multi-masks">
                            <div style={{width: '32%'}} />
                            <div className="cmds-skeleton-loader__item-mask" style={{marginRight: '8%'}} />
                            <div className="cmds-skeleton-loader__item-mask" style={{marginRight: '8%'}} />
                            <div className="cmds-skeleton-loader__item-mask" style={{marginRight: '8%'}} />
                            <div className="cmds-skeleton-loader__item-mask" style={{marginRight: '8%'}} />
                            <div className="cmds-skeleton-loader__item-mask" style={{marginRight: '8%'}} />
                            <div className="cmds-skeleton-loader__item-mask" style={{marginRight: '8%'}} />
                        </div>
                    </div>
                </div>
            </SkeletonLoader>
        )
    }
];

export {examples};
