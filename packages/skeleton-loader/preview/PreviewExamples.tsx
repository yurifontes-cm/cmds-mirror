import React, {Component, useState} from 'react';
import {SkeletonLoader, SkeletonLoaderRow, SkeletonLoaderItem} from '../src';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';
import './Preview.css';

const controls = [
    {
        name: 'Composition',
        id: 'composition',
        type: 'union',
        values: [
            {
                name: 'Single item',
                id: 'single-item',
            },
            {
                name: 'Single item 50%',
                id: 'single-item-50',
            },
            {
                name: 'Multiple items in single row',
                id: 'row-multiple',
            },
            {
                name: 'Full composition',
                id: 'full-composition',
            },
            {
                name: 'With other items',
                id: 'other-items',
            },
            {
                name: '💀 old classes shit, for testing only',
                id: 'old-shit',
            },
        ],
    },
    {
        name: 'Background',
        id: 'background',
        type: 'union',
        values: [
            {
                name: 'Light',
                id: 'background-light',
            },
            {
                name: 'Grey',
                id: 'background-grey',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        background: 'background-light',
        composition: 'full-composition',
        theme: 'theme-none',
    },
};

const InteractiveExample = ({controlState: exampleState}) => {
    const [showLoader, setShowLoader] = useState(false);

    const isGreyBackground = exampleState.background === 'background-grey';

    const isCurrentVersion = exampleState.composition !== 'old-shit';

    const displayVariant = {
        'single-item': <SkeletonLoaderItem />,
        'single-item-50': <SkeletonLoaderItem width="50%" />,
        'row-multiple': <React.Fragment>
                <SkeletonLoaderRow>
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                </SkeletonLoaderRow>
                <SkeletonLoaderRow>
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                    <SkeletonLoaderItem width="25%" />
                </SkeletonLoaderRow>
            </React.Fragment>,
        'full-composition': <React.Fragment>
                <SkeletonLoaderRow>
                    <SkeletonLoaderItem width="50%" />
                </SkeletonLoaderRow>
                <SkeletonLoaderRow>
                    <SkeletonLoaderItem width="20%" />
                </SkeletonLoaderRow>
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
            </React.Fragment>,
        'other-items': <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                <div>
                    <Input
                        id="full-name"
                        label="Full name"
                        hideLabel={true}
                        placeholder="Philip J. Fry"
                        onChange={() => {}}
                    />
                </div>
                <SkeletonLoaderItem width="10rem" />
            </div>,
    }

    return (
        <div
            className={`c-preview-skeleton-loader-${exampleState.theme}-theme`} style={{
                backgroundColor: isGreyBackground ? '#f5f6f8' : 'transparent',
                width: '100%'}}>
            {isCurrentVersion ? (
                <React.Fragment>
                    <div style={{marginBottom: '1rem'}}>
                        <Button id="skeleton-loader-example" size="small" appearance="secondary" onClick={() => setShowLoader(!showLoader)}>{showLoader ? 'Hide loader' : 'Show loader'}</Button>
                    </div>
                    {showLoader && (
                        <SkeletonLoader>
                            {displayVariant[exampleState.composition]}
                        </SkeletonLoader>
                    )}
                </React.Fragment>
            ) : (
                <React.Fragment>
                    <div>Duplicate</div>
                    <div style={{marginBottom: '24px', border: '2px solid pink', padding: '30px', backgroundColor: ''}}><p>One</p>
                    <SkeletonLoader>
                        <div className="cmds-skeleton-loader__section">
                            <div className="cmds-skeleton-loader__block">
                                <div className="cmds-skeleton-loader__item multi-masks">
                                    <div style={{width: '32%'}} />
                                    <div className="cmds-skeleton-loader__item-mask" style={{marginRight: '15%'}} />
                                </div>
                            </div>
                        </div>
                    </SkeletonLoader>
                    </div>
                    <div style={{marginBottom: '24px', border: '2px solid pink', padding: '30px', backgroundColor: ''}}><p>Two</p>
                    <SkeletonLoader>
                        <div className="cmds-skeleton-loader__section c-skeleton-loader-container">
                            <div className="cmds-skeleton-loader__item c-skeleton-loader-title">
                                <div className="c-skeleton-loader-title__inner" />
                                <div className="cmds-skeleton-loader__item-mask" />
                            </div>
                            <div className="c-skeleton-loader-box cmds-spacing--inner">
                                <div className="cmds-grid cmds-grid--v-center cmds-grid--gutter-h-2">
                                    <div className="c-skeleton-loader-card-type cmds-spacing--inner-small">
                                        <div className="cmds-skeleton-loader__item">
                                            <div className="c-skeleton-loader-card-type__inner" />
                                            <div className="cmds-skeleton-loader__item-mask" />
                                        </div>
                                    </div>
                                    <div
                                        className="cmds-skeleton-loader__item
                                        c-skeleton-loader-content c-skeleton-loader-content__card-details"
                                    />
                                    <div className="cmds-skeleton-loader__item cmds-grid--split c-skeleton-loader-content" />
                                </div>
                            </div>
                        </div>
                    </SkeletonLoader>
                    </div>
                    <div style={{marginBottom: '24px', border: '2px solid pink', padding: '30px', backgroundColor: ''}}><p>Three</p>
                        <SkeletonLoader>
                            <div className="cmds-skeleton-loader__section cmds-skeleton-loader__section--no-divider">
                                <div className="cmds-skeleton-loader__item">
                                    <div className="cmds-skeleton-loader__item-mask" />
                                    <div style={{width: '200px'}} />
                                </div>
                            </div>
                        </SkeletonLoader>
                    </div>
                    <div style={{marginBottom: '24px', border: '2px solid pink', padding: '30px', backgroundColor: ''}}><p>Four</p>
                    <SkeletonLoader>
                        <div className="cmds-skeleton-loader__section">
                            <div className="cmds-skeleton-loader__block">
                                <div className="cmds-skeleton-loader__item" />
                            </div>
                            <div className="cmds-skeleton-loader__block">
                                <div className="cmds-skeleton-loader__item" />
                            </div>
                        </div>
                    </SkeletonLoader>
                    </div>
                    <div className="c-preview-skeleton-loader-recreate" style={{marginTop: '3rem'}}>
                        Recreate
                        <div style={{marginBottom: '24px', border: '2px solid pink', padding: '30px', backgroundColor: ''}}><p>One</p>
                        <SkeletonLoader>
                            <SkeletonLoaderRow>
                                <SkeletonLoaderItem width="32%" />
                                <div style={{flexGrow: '1'}}><SkeletonLoaderItem /></div>
                            </SkeletonLoaderRow>
                        </SkeletonLoader>
                        </div>
                        <div style={{marginBottom: '24px', border: '2px solid pink', padding: '30px', backgroundColor: ''}}><p>Two</p>
                        <SkeletonLoader>
                            <div className="c-skeleton-loader-container">
                                <div className="c-skeleton-loader-title">
                                    <SkeletonLoaderRow>
                                        <SkeletonLoaderItem />
                                        <div className="c-skeleton-loader-title__inner" />
                                        <div style={{flexGrow: '1'}} />
                                    </SkeletonLoaderRow>
                                </div>
                                <div className="c-skeleton-loader-box">
                                    <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                                        <div className="c-skeleton-loader-card-type">
                                            <SkeletonLoaderItem width="38px" />
                                        </div>
                                        <div className="c-skeleton-loader-content c-skeleton-loader-content__card-details">
                                            <SkeletonLoaderItem />
                                        </div>
                                        <div className="c-skeleton-loader-content">
                                            <SkeletonLoaderItem />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SkeletonLoader>
                        </div>
                        <div style={{marginBottom: '24px', border: '2px solid pink', padding: '30px', backgroundColor: ''}}><p>Three</p>
                            <SkeletonLoader>
                                <SkeletonLoaderRow>
                                    <div style={{flexGrow: '1'}} />
                                    <SkeletonLoaderItem width="200px" />
                                </SkeletonLoaderRow>
                            </SkeletonLoader>
                        </div>
                        <div style={{marginBottom: '24px', border: '2px solid pink', padding: '30px', backgroundColor: ''}}><p>Four</p>
                            <SkeletonLoader>
                                <SkeletonLoaderRow>
                                    <SkeletonLoaderItem width="100%" />
                                </SkeletonLoaderRow>
                                <SkeletonLoaderRow>
                                    <SkeletonLoaderItem width="100%" />
                                </SkeletonLoaderRow>
                            </SkeletonLoader>
                        </div>
                    </div>
                </React.Fragment>
            )}
        </div>
    );
};

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};
