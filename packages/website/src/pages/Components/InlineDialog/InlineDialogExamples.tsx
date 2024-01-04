import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {InlineDialog} from '@cmds/inline-dialog';
import {Button, FilterButton} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Checkbox} from '@cmds/checkbox';
import {TagIcon} from '@cmds/icon';

import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {ViewportData} from '@cmds/inline-dialog/dist/InlineDialog';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Button',
        id: 'button',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'FilterButton',
                id: 'filter-button',
            },
        ],
    },
    {
        name: 'Width',
        id: 'width',
        type: 'union',
        values: [
            {
                name: 'Default (auto)',
                id: 'auto',
            },
            {
                name: '500px',
                id: '500px',
            },
            {
                name: '12rem',
                id: '12rem',
            },
            {
                name: 'max(150px, 100%)',
                id: 'max(150px, 100%)',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const InlineDialogExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        button: 'default',
        offset: 'top-viewport',
        width: 'auto',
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

    const [isDialogOpen, setDialogOpen] = useState(false);
    const [isFilterActive, setFilterActive] = useState(false);
    const [currentFilters, setCurrentFilters] = useState([]);
    const [filterText, setFilterText] = useState('All types');

    const getFilterText = () => {
        if (currentFilters.length > 1) {
            return `Types (` + `${currentFilters.length}` + `)`;
        } else if (currentFilters.length === 1) {
            return currentFilters;
        } else if (currentFilters.length === 0) {
            return 'All types';
        } else {
            return 'All types';
        }
    }

    const showButton = {
        'default':
            <Button id="search-filter" appearance="secondary" onClick={() => {}}>
                All types
            </Button>,
        'filter-button':
            <FilterButton
                id="example-tag-filter"
                isFilterActive={isFilterActive}
                onClear={() => {
                    setCurrentFilters([]);
                    setFilterActive(false);
                }}
                iconSlot={<TagIcon size="16" />}>
                <span className="cmds-g-visuallyhidden">Tag selected:</span> {getFilterText()}
            </FilterButton>
    }

    const onChange = (label: string) => {
        if (!currentFilters.includes(label)) {
            setCurrentFilters([...currentFilters, label]);
            setFilterActive(true);
        }
        if (currentFilters.includes(label)) {
            setFilterActive(true);
            setCurrentFilters(currentFilters.filter((item) => {
                return item !== label;
            }));
        }
    }

    const showExampleButtonCode = {
        'default':
            `<button
                    id="search-filter"
                    className="c-button-base"
                    onClick={() => {console.log('button clicked')}} // your own function
                >
                    All types
                </button>`,
        'filter-button':
            `<FilterButton
                    id="example-tag-filter"
                    isFilterActive={isFilterActive}
                    onClear={onClear}
                    iconSlot={<TagIcon size="16" />}>
                    <span className="cmds-g-visuallyhidden">Tag selected:</span> All types
                </FilterButton>`,
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{minHeight: '200px', paddingTop: '2rem'}}>
                                <InlineDialog
                                    width={exampleState.width}
                                    id="dialog-preview"
                                    buttonSlot={showButton[exampleState.button]}
                                    contentSlot={
                                        <Spacing inside="base">
                                            <Checkbox
                                                id="lists"
                                                name="lists=inline-dialog"
                                                checked={currentFilters.includes('Lists')}
                                                onChange={exampleState.button === 'filter-button' ? () => onChange('Lists') : () => {}}
                                                label="Lists"
                                            />
                                            <Checkbox
                                                id="segments"
                                                name="lists-inline-dialog"
                                                checked={currentFilters.includes('Segments')}
                                                onChange={exampleState.button === 'filter-button' ? () => onChange('Segments') : () => {}}
                                                label="Segments"
                                            />
                                            <Checkbox
                                                id="engagement-segments"
                                                name="lists-inline-dialog"
                                                checked={currentFilters.includes('Engagement segments')}
                                                onChange={exampleState.button === 'filter-button' ? () => onChange('Engagement segments') : () => {}}
                                                label="Engagement segments"
                                            />
                                        </Spacing>
                                    }
                                />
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
                name="InlineDialog"
                hiddenProps={['offset']}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {InlineDialog} from '@cmds/inline-dialog';
import {Checkbox} from '@cmds/checkbox';
import {Spacing} from '@cmds/spacing';${exampleState.button === 'filter-button' ? `
import {FilterButton} from '@cmds/button';
import {TagIcon} from '@cmds/icon';` : ''}

const Example = () => {${exampleState.button === 'filter-button' ? `
    const [isFilterActive, setFilterActive] = useState(false);
    const [currentFilters, setCurrentFilters] = useState([]);

    const onClear = () => {
        setCurrentFilters([]);
        setFilterActive(false);
    };` : ''}

    return (
        <InlineDialog ${exampleState.width !== 'auto' ? `
            width="${exampleState.width}"` : ''}
            onTriggerClick={(isActive) => {
                // some kind of analytics call if necessary
            }}
            id="website-example"
            buttonSlot={
                ${showExampleButtonCode[exampleState.button]}
            }
            contentSlot={
                <Spacing inside="base">
                    <Checkbox
                        id="lists"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        label="Lists"
                    />
                    <Checkbox
                        id="segments"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        label="Segments"
                    />
                    <Checkbox
                        id="engagement-segments"
                        name="recipient-type"
                        onChange={() => {onCheckboxChange()}} // your own function
                        label="Engagement segments"
                    />
              </Spacing>
            }
        />
    );
}

export {Example};`}
            />
        </div>
    );
};

export {InlineDialogExamples};
