import React, {Component} from 'react';
import classNames from 'classnames';

import {
    Icon,
    MultiStateIcon,
    AddIcon,
    ArrowRightIcon,
    ArrowDownIcon,
    BackIcon,
    CalendarIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseDropdownIcon,
    DownloadIcon,
    ExternalLinkIcon,
    HorizontalArrowIcon,
    InfoIcon,
    OpenDropdownIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StarFilledIcon,
    TickIcon,
    UserIcon,
    UserCheckIcon,
    UserCrossIcon,
    CloseIcon,
    CopyIcon,
    DeleteIcon,
    EditIcon,
    HideIcon,
    PreviewIcon,
    TagIcon,
    OverflowIcon,
    ListIcon,
    ThumbnailIcon,
    CogIcon,
    FilterIcon,
    LightbulbIcon,
    ArrowRightCircleIcon,
    ClockIcon,
    EmailIcon,
    GlobeIcon,
    HomeIcon,
    LineTickIcon,
    LoaderIcon,
    FileTextIcon,
    MobileIcon,
    RotateIcon,
    SegmentIcon,
    SendIcon,
    VisibleIcon,
    WarningIcon,
    CMLogoIcon,
    DatabaseIcon,
    TableIcon,
    ThumbsUpIcon,
    ThumbsDownIcon,
} from '../src';

const controls = [
    {
        name: 'Component',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Icon',
                id: 'component-icon',
            },
            {
                name: 'MultiStateIcon',
                id: 'component-multi',
            },
            {
                name: 'Custom',
                id: 'component-custom',
            },
        ],
    },
    {
        name: 'Symbol',
        id: 'symbol',
        viewCategories: ['component-multi'],
        type: 'select',
        values: [
            {
                name: 'Star',
                id: 'star',
            },
            {
                name: 'Tick',
                id: 'tick',
            },
        ],
    },
    {
        name: 'State',
        id: 'state',
        viewCategories: ['component-multi'],
        type: 'union',
        values: [
            {
                name: 'Active',
                id: 'active',
            },
            {
                name: 'Inactive (appears invisible for animation)',
                id: 'inactive',
            },
        ],
    },
    {
        name: 'Icon',
        id: 'icon',
        viewCategories: ['component-icon'],
        type: 'select',
        values: [
            {
                name: 'CMLogoIcon',
                id: 'CMLogoIcon',
            },
            {
               name: 'ArrowRightCircleIcon',
               id: 'ArrowRightCircleIcon',
            },
            {
                name: 'ClockIcon',
                id: 'ClockIcon',
            },
            {
                name: 'DatabaseIcon',
                id: 'DatabaseIcon',
            },
            {
                name: 'EmailIcon',
                id: 'EmailIcon',
            },
                {
                name: 'GlobeIcon',
                id: 'GlobeIcon',
            },
                {
                name: 'HomeIcon',
                id: 'HomeIcon',
            },
                {
               name: 'LineTickIcon',
               id: 'LineTickIcon',
            },
               {
               name: 'LoaderIcon',
               id: 'LoaderIcon',
            },
            {
                name: 'FileTextIcon',
                id: 'FileTextIcon',
            },
            {
                name: 'MobileIcon',
                id: 'MobileIcon',
            },
            {
              name: 'RotateIcon',
              id: 'RotateIcon',
            },
            {
              name: 'SegmentIcon',
              id: 'SegmentIcon',
            },
            {
              name: 'SendIcon',
              id: 'SendIcon',
            },
            {
                name: 'VisibleIcon',
                id: 'VisibleIcon',
            },
            {
             name: 'WarningIcon',
             id: 'WarningIcon',
            },
            {
                name: 'BackIcon',
                id: 'BackIcon',
            },
            {
                name: 'CalendarIcon',
                id: 'CalendarIcon',
            },
            {
                name: 'CloseIcon',
                id: 'CloseIcon',
            },
            {
                name: 'CloseDropdownIcon',
                id: 'CloseDropdownIcon',
            },
            {
                name: 'OpenDropdownIcon',
                id: 'OpenDropdownIcon',
            },
            {
                name: 'CopyIcon',
                id: 'CopyIcon',
            },
            {
                name: 'DeleteIcon',
                id: 'DeleteIcon',
            },
            {
                name: 'PreviewIcon',
                id: 'PreviewIcon',
            },
            {
                name: 'EditIcon',
                id: 'EditIcon',
            },
            {
                name: 'ExternalLinkIcon',
                id: 'ExternalLinkIcon',
            },
            {
                name: 'HideIcon',
                id: 'HideIcon',
            },
            {
                name: 'TagIcon',
                id: 'TagIcon',
            },
            {
                name: 'TableIcon',
                id: 'TableIcon',
            },
            {
                name: 'ThumbsUpIcon',
                id: 'ThumbsUpIcon',
            },
            {
                name: 'ThumbsDownIcon',
                id: 'ThumbsDownIcon',
            },
            {
                name: 'DownloadIcon',
                id: 'DownloadIcon',
            },
            {
                name: 'OverflowIcon',
                id: 'OverflowIcon',
            },
            {
                name: 'SearchIcon',
                id: 'SearchIcon',
            },
            {
                name: 'StarIcon',
                id: 'StarIcon',
            },
            {
                name: 'StarFilledIcon',
                id: 'StarFilledIcon',
            },
            {
                name: 'ArrowDownIcon',
                id: 'ArrowDownIcon',
            },
            {
                name: 'CheckIcon',
                id: 'CheckIcon',
            },
            {
                name: 'CautionIcon',
                id: 'CautionIcon',
            },
            {
                name: 'CloseCircleIcon',
                id: 'CloseCircleIcon',
            },
            {
                name: 'InfoIcon',
                id: 'InfoIcon',
            },
            {
                name: 'TickIcon',
                id: 'TickIcon',
            },
            {
                name: 'ListIcon',
                id: 'ListIcon',
            },
            {
                name: 'ThumbnailIcon',
                id: 'ThumbnailIcon',
            },
            {
                name: 'AddIcon',
                id: 'AddIcon',
            },
            {
                name: 'ResetIcon',
                id: 'ResetIcon',
            },
            {
                name: 'RemoveIcon',
                id: 'RemoveIcon',
            },
            {
                name: 'UserIcon',
                id: 'UserIcon',
            },
            {
                name: 'UserCheckIcon',
                id: 'UserCheckIcon',
            },
            {
                name: 'UserCrossIcon',
                id: 'UserCrossIcon',
            },
            {
                name :'CogIcon',
                id: 'CogIcon',
            },
            {
                name :'FilterIcon',
                id: 'FilterIcon',
            },
            {
                name :'LightbulbIcon',
                id: 'LightbulbIcon',
            },
        ]
            .concat()
            .sort((a: any, b: any) => {
                const nameA = a.name.toLowerCase();
                const nameB = b.name.toLowerCase();

                if (nameA < nameB) {
                    return -1;
                }
                if (nameA > nameB) {
                    return 1;
                }

                return 0;
            }),
    },
    {
        name: 'Size',
        id: 'size',
        viewCategories: ['component-icon', 'component-multi'],
        type: 'union',
        values: [
            {
                name: 'Tiny',
                id: 'tiny',
            },
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'X-Large',
                id: 'x-large',
            },
            {
                name: 'Custom – 78px',
                id: '78px',
            },
            {
                name: 'Custom – 60rem',
                id: '60rem',
            },
            {
                name: 'Custom – 27px',
                id: '27px',
            },
        ],
    },
    {
        name: 'Preset',
        id: 'colorPreset',
        viewCategories: ['component-icon'],
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Success',
                id: 'status-success',
            },
            {
                name: 'Error',
                id: 'status-error',
            },
            {
                name: 'Warning',
                id: 'status-warning',
            },
            {
                name: 'Info',
                id: 'status-info',
            },
            {
                name: 'Brand',
                id: 'brand',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        viewCategories: ['component-icon', 'component-multi'],
        type: 'options',
        values: [
            {
                name: 'Custom properties',
                id: 'hasCustomProps',
            },
            {
                name: 'isExactSize',
                id: 'isExactSize',
            },
        ],
    },
    {
        name: 'Color',
        id: 'color',
        viewCategories: ['component-icon'],
        type: 'union',
        values: [
            {
                name: 'Default (currentColor)',
                id: 'currentColor',
            },
            {
                name: 'peachpuff',
                id: 'peachpuff',
            },
            {
                name: '#000',
                id: '#000',
            },
            {
                name: '#f0f',
                id: '#f0f',
            },
        ],
    },
];


const controlSetup = {
    controls,
    defaultState: {
        viewCategory: 'component-icon',
        size: 'x-large',
        icon: 'InfoIcon',
        color: 'currentColor',
        symbol: 'star',
        state: 'active',
        isExactSize: false,
        colorPreset: undefined,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    const IconByType: {[key: string]: any} = {
        BackIcon,
        CloseDropdownIcon,
        OpenDropdownIcon,
        CalendarIcon,
        ExternalLinkIcon,
        DownloadIcon,
        SearchIcon,
        StarIcon,
        StarFilledIcon,
        ArrowDownIcon,
        CheckIcon,
        CautionIcon,
        CloseCircleIcon,
        InfoIcon,
        TickIcon,
        CloseIcon,
        CopyIcon,
        DeleteIcon,
        EditIcon,
        HideIcon,
        PreviewIcon,
        TagIcon,
        OverflowIcon,
        ListIcon,
        ThumbnailIcon,
        AddIcon,
        ResetIcon,
        RemoveIcon,
        UserIcon,
        UserCheckIcon,
        UserCrossIcon,
        CogIcon,
        FilterIcon,
        LightbulbIcon,
        ArrowRightCircleIcon,
        ClockIcon,
        EmailIcon,
        GlobeIcon,
        HomeIcon,
        LineTickIcon,
        LoaderIcon,
        FileTextIcon,
        MobileIcon,
        RotateIcon,
        SegmentIcon,
        SendIcon,
        VisibleIcon,
        WarningIcon,
        CMLogoIcon,
        DatabaseIcon,
        TableIcon,
        ThumbsUpIcon,
        ThumbsDownIcon,
    };

    const {colorPreset} = exampleState;

    const hasColorPreset = colorPreset !== 'none';

    const Tag = IconByType[exampleState.icon];

    const specialProps =
        exampleState.icon === 'TickIcon'
            ? {
                  isActive: true,
              }
            : {};

    return (
        <div
            className={classNames({
            'c-preview': true,
            'c-preview--has-custom-properties': exampleState.hasCustomProps,
        })}>
            {exampleState.viewCategory === 'component-icon'
                ? <Tag
                        size={exampleState.size}
                        colorPreset={hasColorPreset ? colorPreset : undefined}
                        color={exampleState.color}
                        isExactSize={exampleState.isExactSize}
                        {...specialProps}
                /> : null}
            {exampleState.viewCategory === 'component-custom' ? <Icon size={exampleState.size} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/></Icon> : null }
            {exampleState.viewCategory === 'component-multi' ? <MultiStateIcon
                size={exampleState.size}
                color={exampleState.color}
                state={exampleState.state}
                symbol={exampleState.symbol}
                label="Example label"
                isInlineBlock={false}
                isExactSize={exampleState.isExactSize}
                {...specialProps}
                /> : null}
        </div>
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => {
            const showMultiStateIconCode = `<MultiStateIcon${controlState.size ? `
    size="${controlState.size}"` : '' } ${controlState.state ? `
    state="${controlState.state}"` : '' } ${controlState.symbol ? `
    symbol="${controlState.symbol}"` : '' }
/>`;

            const showCode = {
                'component-multi': showMultiStateIconCode,
                'component-icon': `code already in docs 🍩`,
            }

            return showCode[controlState.viewCategory];
        },
    },
];

export {examples};
