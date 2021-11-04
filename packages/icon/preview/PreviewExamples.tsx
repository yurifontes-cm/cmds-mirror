import React, {Component} from 'react';
import {staticExamples} from './StaticExamples';

import {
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
    StepsIcon,
    TickIcon,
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
    ArrowRightCircleIcon,
    ClockIcon,
    CompareIcon,
    CrossIcon,
    DesignSpamTestIcon,
    EmailIcon,
    GlobeIcon,
    HomeIcon,
    LineTickIcon,
    LoaderIcon,
    ManageTextIcon,
    MobileIcon,
    MoveActiveIcon,
    MoveUnsubscribeIcon,
    PenIcon,
    RotateIcon,
    ScheduleIcon,
    SegmentIcon,
    SendIcon,
    VisibleIcon,
    WarningIcon,
} from '../src';

const controls = [
    {
        name: 'Icon',
        id: 'icon',
        type: 'select',
        values: [
            {
               name: 'ArrowRightCircleIcon',
               id: 'ArrowRightCircleIcon',
            },
            {
                name: 'ClockIcon',
                id: 'ClockIcon',
            },
            {
                name: 'CompareIcon',
                id: 'CompareIcon',
            },
                {
                name: 'CrossIcon',
                id: 'CrossIcon',
            },
                {
                name: 'DesignSpamTestIcon',
                id: 'DesignSpamTestIcon',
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
                name: 'ManageTextIcon',
                id: 'ManageTextIcon',
            },
            {
                name: 'MobileIcon',
                id: 'MobileIcon',
            },
            {
                name: 'MoveActiveIcon',
                id: 'MoveActiveIcon',
            },
            {
               name: 'MoveUnsubscribeIcon',
               id: 'MoveUnsubscribeIcon',
            },
            {
               name: 'PenIcon',
               id: 'PenIcon',
            },
            {
              name: 'RotateIcon',
              id: 'RotateIcon',
            },
            {
                name: 'ScheduleIcon',
                id: 'ScheduleIcon',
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
        ],
    },
    {
        name: 'Color',
        id: 'color',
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
        size: 'x-large',
        icon: 'InfoIcon',
        color: 'currentColor',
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
        StepsIcon,
        UserCheckIcon,
        UserCrossIcon,
        CogIcon,
        FilterIcon,
        ArrowRightCircleIcon,
        ClockIcon,
        CompareIcon,
        CrossIcon,
        DesignSpamTestIcon,
        EmailIcon,
        GlobeIcon,
        HomeIcon,
        LineTickIcon,
        LoaderIcon,
        ManageTextIcon,
        MobileIcon,
        MoveActiveIcon,
        MoveUnsubscribeIcon,
        PenIcon,
        RotateIcon,
        ScheduleIcon,
        SegmentIcon,
        SendIcon,
        VisibleIcon,
        WarningIcon,
    };

    const Tag = IconByType[exampleState.icon];

    const specialProps =
        exampleState.icon === 'TickIcon'
            ? {
                  isActive: true,
              }
            : {};

    return (
        <Tag
            size={exampleState.size}
            color={exampleState.color}
            {...specialProps}
        />
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
