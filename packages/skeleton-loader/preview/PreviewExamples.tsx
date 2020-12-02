import React, {Component} from 'react';
import {SkeletonLoader, SkeletonLoaderRow, SkeletonLoaderItem} from '../src';
import './Preview.css';

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div>w</div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
    },
    {
        name: 'Simple example',
        category: 'v3.1.0 and up ✨',
        component: () => (
            <SkeletonLoader>
                <SkeletonLoaderItem width="50%" />
                <SkeletonLoaderItem width="20%" />
                <SkeletonLoaderRow>
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                </SkeletonLoaderRow>
                <SkeletonLoaderRow>
                    <SkeletonLoaderItem width="30%" />
                    <SkeletonLoaderItem width="30%" />
                    <SkeletonLoaderItem width="20%" />
                    <SkeletonLoaderItem width="20%" />
                </SkeletonLoaderRow>
            </SkeletonLoader>
        )
    },
    {
        name: 'One item',
        category: 'v3.1.0 and up ✨',
        component: () => (
            <SkeletonLoader>
                <SkeletonLoaderItem width="50%" />
            </SkeletonLoader>
        )
    },
    {
        name: 'Items in a Row',
        category: 'v3.1.0 and up ✨',
        component: () => (
            <SkeletonLoader>
                <SkeletonLoaderRow>
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                </SkeletonLoaderRow>
            </SkeletonLoader>
        )
    },
    {
        name: 'Default',
        category: '🕰 Old shit',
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
        category: '🕰 Old shit',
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
        category: '🕰 Old shit',
        component: () => (
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                        <div className="cmds-skeleton-loader__item" />
                    </div>
                    <div className="cmds-skeleton-loader__item" />
                </div>
            </SkeletonLoader>
        )
    },
    {
        name: 'Row with 20 percent width',
        category: '🕰 Old shit',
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
        category: '🕰 Old shit',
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
        category: '🕰 Old shit',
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
        category: '🕰 Old shit',
        component: () => (
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '40%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                </div>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '40%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                </div>
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
                        <div className="cmds-skeleton-loader__item">
                            <div style={{width: '20%'}} />
                            <div className="cmds-skeleton-loader__item-mask" />
                        </div>
                    </div>
                    <div className="cmds-skeleton-loader__block">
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
        category: '🕰 Old shit',
        component: () => (
            <SkeletonLoader>
                <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
                    <div className="cmds-skeleton-loader__block">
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
                <div className="cmds-skeleton-loader__section">
                    <div className="cmds-skeleton-loader__block">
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
            </SkeletonLoader>
        )
    },
    {
        name: 'Multiple masks',
        category: '🕰 Old shit',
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
    },
];

export {examples};
