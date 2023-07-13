import React, {useRef, useState} from 'react';
import classNames from 'classnames';
import {Button} from '../src/Button';
import {IconButton} from '../src/IconButton';
import {FilterButton} from '../src/FilterButton';
import {InlineDialog} from '@cmds/inline-dialog';
import {Spacing} from '@cmds/spacing';
import {Choice} from '@cmds/choice';
import {FilterIcon, CloseCircleIcon, HorizontalArrowIcon, ExternalLinkIcon} from '@cmds/icon';
import {staticExamples} from './StaticExamples';
import {InboxIcon} from './InboxIcon';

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
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isInlineText: false,
                    };
                },
            },
            {
                name: 'FilterButton',
                id: 'filterButton',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isInlineText: false,
                    };
                },
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
        viewCategories: ['button', 'iconButton'],
        type: 'union',
        values: [
            {
                name: 'Flat Primary',
                id: 'flat-primary',
                default: true,
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isInlineText: false,
                    };
                },
            },
            {
                name: 'Secondary',
                id: 'secondary',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isInlineText: false,
                    };
                },
            },
            {
                name: 'Link',
                id: 'link',
                hideOption: (controlState: any) => {
                    return (
                        controlState.size === 'small' ||
                        controlState.size === 'full' ||
                        controlState.viewCategory === 'iconButton'
                    );
                },
            },
            {
                name: 'Link secondary',
                id: 'link-secondary',
                hideOption: (controlState: any) => {
                    return (
                        controlState.size === 'small' ||
                        controlState.size === 'full' ||
                        controlState.viewCategory === 'iconButton'
                    );
                },
            },
            {
                name: 'Link destructive',
                id: 'link-destructive',
                hideOption: (controlState: any) => {
                    return (
                        controlState.size === 'small' ||
                        controlState.size === 'full' ||
                        controlState.viewCategory === 'iconButton'
                    );
                },
            },
            {
                name: 'Outline',
                id: 'outline',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isInlineText: false,
                    };
                },
                hideOption: (controlState: any) => {
                    return controlState.viewCategory === 'iconButton';
                },
            },
            {
                name: 'Text',
                id: 'text',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isInlineText: false,
                    };
                },
                hideOption: (controlState: any) => {
                    return controlState.viewCategory === 'iconButton';
                },
            },
            {
                name: 'None (default for IconButton)',
                id: 'none',
                hideOption: (controlState: any) => {
                    return controlState.viewCategory === 'button';
                },
            },
            {
                name: 'Simple',
                id: 'simple',
                hideOption: (controlState: any) => {
                    return controlState.viewCategory === 'button';
                },
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        viewCategories: ['button'],
        viewSubCategories: ['flat-primary', 'secondary', 'text', 'outline'],
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Large (default)',
                id: 'large',
                default: true,
            },
            {
                name: 'Full',
                id: 'full',
                hideOption: (controlState: any) => {
                    return controlState.appearance === 'text' || controlState.appearance === 'outline';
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
        name: 'Disabled',
        id: 'disabled',
        viewCategories: ['button', 'iconButton'],
        viewSubCategories: ['flat-primary', 'secondary', 'simple', 'none'],
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
                hideOption: (controlState: any) => {
                    return controlState.isLoading === true;
                },
            },
        ],
    },
    {
        name: 'Block setting',
        id: 'block',
        type: 'options',
        viewCategories: ['iconButton'],
        values: [
            {
                name: 'Block mode',
                id: 'isBlock',
            },
        ],
    },
    {
        name: 'Loading',
        id: 'loading',
        viewCategories: ['button'],
        type: 'options',
        values: [
            {
                name: 'Loading',
                id: 'isLoading',
                hideOption: (controlState: any) => {
                    return controlState.size === 'small';
                },
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'In inline dialog',
                id: 'inInlineDialog',
                hideOption: (controlState: any) => {
                    return controlState.viewCategory !== 'filterButton';
                },
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes-inline',
        viewCategory: ['button'],
        viewSubCategories: ['link', 'link-secondary'],
        type: 'options',
        values: [
            {
                name: 'Inline with text',
                id: 'isInlineText',
                hideOption: (controlState: any) => {
                    return controlState.hasCustomProps === true;
                },
            },
        ],
    },
    {
        name: 'Focus',
        id: 'focus',
        type: 'options',
        values: [
            {
                name: 'Has focus visible',
                id: 'hasFocusVisible',
            },
        ],
    },
    {
        name: 'CustomProps',
        id: 'customprops',
        viewCategories: ['button', 'iconButton'],
        type: 'options',
        values: [
            {
                name: 'Custom props',
                id: 'hasCustomProps',
                hideOption: (controlState: any) => {
                    return controlState.isInlineText === true;
                },
            },
            {
                name: 'Responsive',
                id: 'isResponsive',
                hideOption: (controlState: any) => {
                    return controlState.isInlineText === true;
                },
                enableRule: (event: any, controlState: any) => {
                    if (controlState.icon === 'none' && !controlState.isResponsive) {
                        return {icon: 'left'};
                    }
                },
            },
            {
                name: 'Link',
                id: 'isLink',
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
                name: 'Custom',
                id: 'custom',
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
        appearance: 'flat-primary',
        size: 'large',
        icon: 'none',
        viewCategory: 'button',
        isInlineText: false,
        isLink: false,
        isBlock: false,
        theme: 'theme-none'
    },
};

const interactiveExample = ({controlState}) => {
    const buttonText = (appearance: string) => {
        let btnText = '';

        switch (appearance) {
            case 'flat-primary':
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
        button: (
            <Button
                {...{
                    appearance: controlState.appearance,
                    size: controlState.size,
                    disabled: controlState.disabled,
                    isLoading: controlState.isLoading,
                    hasFocusVisible: controlState.hasFocusVisible,
                }}
                href={controlState.isLink ? 'https://cmds.campmon.com/' : undefined}
                target={controlState.isLink ? '_blank' : undefined}
                id="example-button"
                iconSlotLeft={controlState.icon === 'left' && <HorizontalArrowIcon size="16" />}
                iconSlotRight={controlState.icon === 'right' && <ExternalLinkIcon size="16" />}>
                {buttonText(controlState.appearance)}
            </Button>
        ),
        iconButton: (
            <IconButton
                hasFocusVisible={controlState.hasFocusVisible}
                appearance={controlState.appearance}
                disabled={controlState.disabled}
                href={controlState.isLink ? 'https://cmds.campmon.com/' : undefined}
                target={controlState.isLink ? '_blank' : undefined}
                id="example-icon-button"
                onClick={() => {}}
                isBlock={controlState.isBlock}
                iconTitle="Close this thing">
                {controlState.appearance === 'none' ? <CloseCircleIcon size="32" /> : <InboxIcon />}
            </IconButton>
        ),
        filterButton: (
            <div>
                {controlState.inInlineDialog ? (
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
                                hasFocusVisible={controlState.hasFocusVisible}
                                id="example-button"
                                iconSlot={<FilterIcon size="20" />}
                                isFilterActive={isFiltered}
                                onClear={() => [setFilterButtonText('Filter me please'), setIsFiltered(false)]}>
                                {filterButtonText}
                            </FilterButton>
                        }
                        offset={dialogOffset}
                        contentSlot={
                            <Spacing inside="base">
                                <Choice
                                    id="lists-inline-dialog"
                                    name="recipient-type"
                                    checked={isFiltered}
                                    onChange={() => {
                                        if (filterButtonText === 'Lists') {
                                            setFilterButtonText('Filter me please');
                                            setIsFiltered(!isFiltered);
                                        } else {
                                            setFilterButtonText('Lists');
                                            setIsFiltered(!isFiltered);
                                        }
                                    }}
                                    type="checkbox"
                                    label="Lists"
                                />
                            </Spacing>
                        }
                    />
                ) : (
                    <FilterButton
                        hasFocusVisible={controlState.hasFocusVisible}
                        id="example-button"
                        iconSlot={<FilterIcon size="20" />}
                        isFilterActive={isFiltered}
                        onClick={() => [setFilterButtonText('G’day'), setIsFiltered(true)]}
                        onClear={() => [setFilterButtonText('Filter me please'), setIsFiltered(false)]}>
                        {filterButtonText}
                    </FilterButton>
                )}
            </div>
        ),
    };

    return controlState.isInlineText ? (
        <div>If you ever leave, {showButton[controlState.viewCategory]} I’m coming with you</div>
    ) : (
        <div
            className={classNames({
                'c-branded': controlState.hasCustomProps && controlState.viewCategory === 'button',
                'c-custom-icon-button': controlState.hasCustomProps && controlState.viewCategory === 'iconButton',
                'c-responsive': controlState.isResponsive,
                [`c-preview-button-${controlState.theme}-theme`]: controlState.theme,
            })}>
            {showButton[controlState.viewCategory]}
        </div>
    );
};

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
