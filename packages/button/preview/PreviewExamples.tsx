import React, {useRef, useState} from 'react';
import {Button} from '../src/Button';
import {IconButton} from '../src/IconButton';
import {FilterButton} from '../src/FilterButton';
import {InlineDialog} from '@cmds/inline-dialog';
import {Spacing} from '@cmds/spacing';
import {Choice} from '@cmds/choice';
import {FilterIcon, CloseCircleIcon, HorizontalArrowIcon, ExternalLinkIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Component',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Button',
                id: 'button',
            },
            {
                name: 'IconButton',
                id: 'iconButton',
            },
            {
                name: 'FilterButton',
                id: 'filterButton',
            }
        ]
    },
    {
        name: 'Appearance',
        id: 'appearance',
        viewCategories: ['button'],
        type: 'union',
        values: [
            {
                name: 'Primary (default)',
                id: 'primary',
                default: true,
            },
            {
                name: 'Secondary',
                id: 'secondary',
            },
            {
                name: 'Link',
                id: 'link',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full'
                    );
                },
            },
            {
                name: 'Link secondary',
                id: 'link-secondary',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full'
                    );
                },
            },
            {
                name: 'Outline',
                id: 'outline',
            },
            {
                name: 'Text',
                id: 'text',
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        viewCategories: ['button'],
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Large (default)',
                id: 'large',
                default: true,
            },
            {
                name: 'Full',
                id: 'full',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
        ],
    },
    {
        name: 'Icon',
        viewCategories: ['button'],
        id: 'icon',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Left of text',
                id: 'left',
            },
            {
                name: 'Right of text',
                id: 'right',
            },
        ],
    },
    {
        name: 'Attributes',
        viewCategories: ['button', 'iconButton'],
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isLoading === true ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Loading',
                id: 'isLoading',
                enableRule: (event: any, exampleState: any) => {
                    return {disabled: true};
                },
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
        ],
    },
    {
        name: 'Attributes',
        viewCategories: ['filterButton'],
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'In inline dialog',
                id: 'inInlineDialog',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'primary',
        size: 'large',
        icon: 'none',
        viewCategory: 'button',
    },
}

const interactiveExample = ({controlState}) => {

    const buttonText = (appearance: string) => {
        let btnText = '';

        switch (appearance) {
            case 'primary':
                btnText = 'Send a test campaign';
                break;
            case 'secondary':
                btnText = 'Add new field';
                break;
            default:
                btnText = 'Send a test campaign';
        }

        return btnText;
    };

    const [filterButtonText, setFilterButtonText] = useState('Filter me please');
    const [isFiltered, setIsFiltered] = useState(false);

    const [dialogOffset, setDialogOffset] = useState({
        top: '50px',
        bottom: 'auto',
        right: 'auto',
        left: 'auto',
    });

    const [isDialogOpen, setDialogOpen] = useState(false);

    const showButton = {
        'button':
            <Button
                {...{
                    appearance: controlState.appearance,
                    size: controlState.size,
                    disabled: controlState.disabled,
                    isLoading: controlState.isLoading,
                }}
                id="example-button"
                iconSlotLeft={controlState.icon === 'left' && <HorizontalArrowIcon size="16" />}
                iconSlotRight={controlState.icon === 'right' && <ExternalLinkIcon size="16" />}
                >
                {buttonText(controlState.appearance)}
            </Button>,
        'iconButton':
            <IconButton
                disabled={controlState.disabled}
                id="example-icon-button"
                onClick={() => {}}
                iconTitle="Close this thing"
            >
                <CloseCircleIcon size="32" />
            </IconButton>,
        'filterButton':
            <div>
            {controlState.inInlineDialog ?
                <InlineDialog
                    width={300}
                    onTriggerClick={(openState) => {
                        setDialogOpen(openState as any);
                    }}
                    onClose={() => {
                        setDialogOpen(false);
                    }}
                    isDialogControlledOpen={isDialogOpen}
                    id="dialog-preview"
                    buttonSlot={
                        <FilterButton
                            id="example-button"
                            iconSlot={
                                <FilterIcon size="20" />
                            }
                            isFilterActive={isFiltered}
                            onClick={() => [
                                setFilterButtonText('G’day'),
                                setIsFiltered(true),
                            ]}
                            onClear={() => [
                                setFilterButtonText('Filter me please'),
                                setIsFiltered(false),
                            ]}
                        >
                            {filterButtonText}
                        </FilterButton>
                    }
                    offset={dialogOffset}
                    contentSlot={
                        <Spacing inside="base">
                            <Choice
                                id="lists-inline-dialog"
                                name="recipient-type"
                                onChange={
                                    () => {
                                        if (filterButtonText === 'Lists') {
                                            setFilterButtonText('Filter me please')
                                        } else {
                                            setFilterButtonText('Lists')
                                        }
                                    }
                                }
                                type="checkbox"
                                label="Lists"
                            />
                            <Choice
                                id="segments"
                                name="lists-inline-dialog"
                                onChange={() => {}}
                                type="checkbox"
                                label="Segments"
                            />
                            <Choice
                                id="engagement-segments"
                                name="lists-inline-dialog"
                                onChange={() => {}}
                                type="checkbox"
                                label="Engagement segments"
                            />
                        </Spacing>
                    }
                />
                :
                <FilterButton
                    id="example-button"
                    iconSlot={
                        <FilterIcon size="20" />
                    }
                    isFilterActive={isFiltered}
                    onClick={() => [
                        setFilterButtonText('G’day'),
                        setIsFiltered(true),
                    ]}
                    onClear={() => [
                        setFilterButtonText('Filter me please'),
                        setIsFiltered(false),
                    ]}
                >
                    {filterButtonText}
                </FilterButton>
            }
            </div>,
    }

    return showButton[controlState.viewCategory];
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: interactiveExample,
        controlSetup,
        description: <p>The main button that is used as Call to Actions (CTAs) or form submit buttons.</p>,
        codeSample: ({controlState}) => `wat`,

    },
    ...staticExamples,
];

export {examples};
