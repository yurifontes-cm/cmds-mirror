import React, {Component, useState} from 'react';
import {SkeletonLoader, SkeletonLoaderRow, SkeletonLoaderItem} from '../src';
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
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        composition: 'full-composition',
    },
};

const InteractiveExample = ({controlState: exampleState}) => {
    const [showLoader, setShowLoader] = useState(false);

    return (
        <div style={{width: '100%'}}>
            <button onClick={() => setShowLoader(!showLoader)}>{showLoader ? 'Hide loader' : 'Show loader'}</button>
            {showLoader ? (
                <React.Fragment>
                    <SkeletonLoader>
                        {exampleState.composition === 'single-item' && <SkeletonLoaderItem />}
                        {exampleState.composition === 'single-item-50' && <SkeletonLoaderItem width="50%" />}
                        {exampleState.composition === 'row-multiple' && (
                            <SkeletonLoaderRow>
                                <SkeletonLoaderItem width="25%" />
                                <SkeletonLoaderItem width="25%" />
                                <SkeletonLoaderItem width="25%" />
                                <SkeletonLoaderItem width="25%" />
                            </SkeletonLoaderRow>
                        )}
                        {exampleState.composition === 'full-composition' && (
                            <React.Fragment>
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
                            </React.Fragment>
                        )}
                    </SkeletonLoader>
                    <SkeletonLoader>
                        {exampleState.composition === 'single-item' && <SkeletonLoaderItem />}
                        {exampleState.composition === 'single-item-50' && <SkeletonLoaderItem width="50%" />}
                        {exampleState.composition === 'row-multiple' && (
                            <SkeletonLoaderRow>
                                <SkeletonLoaderItem width="25%" />
                                <SkeletonLoaderItem width="25%" />
                                <SkeletonLoaderItem width="25%" />
                                <SkeletonLoaderItem width="25%" />
                            </SkeletonLoaderRow>
                        )}
                        {exampleState.composition === 'full-composition' && (
                            <React.Fragment>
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
                            </React.Fragment>
                        )}
                    </SkeletonLoader>
                </React.Fragment>
            ) : null}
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
