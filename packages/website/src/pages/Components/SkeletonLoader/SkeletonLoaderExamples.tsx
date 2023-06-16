import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {SkeletonLoader, SkeletonLoaderRow, SkeletonLoaderItem} from '@cmds/skeleton-loader';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

const compositionContent = {
    'single-item': {
        children: `<SkeletonLoaderItem />`,
    },
    'single-item-50': {
        children: `<SkeletonLoaderRow>
                <SkeletonLoaderItem width="50%" />
            </SkeletonLoaderRow>`,
    },
    'row-multiple': {
        children: `<SkeletonLoaderRow>
                <SkeletonLoaderItem width="25%" />
                <SkeletonLoaderItem width="25%" />
                <SkeletonLoaderItem width="25%" />
                <SkeletonLoaderItem width="25%" />
            </SkeletonLoaderRow>`,
    },
    'full-composition': {
        children: `<SkeletonLoaderRow>
                <SkeletonLoaderItem width="50%" />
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
            </SkeletonLoaderRow>`,
    },
};

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const SkeletonLoaderExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        composition: 'full-composition',
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <SkeletonLoader>
                                    {exampleState.composition === 'single-item' && <SkeletonLoaderItem />}
                                    {exampleState.composition === 'single-item-50' && (
                                        <SkeletonLoaderItem width="50%" />
                                    )}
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
                                            <SkeletonLoaderRow>
                                                <SkeletonLoaderItem width="50%" />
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
                                        </React.Fragment>
                                    )}
                                </SkeletonLoader>
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['composition']}
                name="SkeletonLoader"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React from 'react';
import {SkeletonLoader, SkeletonLoaderRow, SkeletonLoaderItem} from '@cmds/skeleton-loader';

const Example = () => {
    return (
        <SkeletonLoader>
            ${compositionContent[exampleState.composition].children}
        </SkeletonLoader>
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {SkeletonLoaderExamples};
