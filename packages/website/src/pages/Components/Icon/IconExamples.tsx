import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import IconSet, {
    Icon,
    MultiStateIcon,
    AddIcon,
    ArrowDownIcon,
    BackIcon,
    CalendarIcon,
    CloseCircleIcon,
    CloseDropdownIcon,
    CautionIcon,
    CheckIcon,
    CloseIcon,
    CogIcon,
    CopyIcon,
    DeleteIcon,
    DownloadIcon,
    EditIcon,
    ExternalLinkIcon,
    HorizontalArrowIcon,
    HideIcon,
    InfoIcon,
    ListIcon,
    OpenDropdownIcon,
    OverflowIcon,
    PreviewIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StarFilledIcon,
    TagIcon,
    ThumbnailIcon,
    TickIcon,
    UserIcon,
    UserCheckIcon,
    UserCrossIcon,
    FilterIcon,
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
    LightbulbIcon,
    DatabaseIcon,
    TableIcon,
    ThumbsUpIcon,
    ThumbsDownIcon,
} from '@cmds/icon';

import {Button} from '@cmds/button';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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
        ]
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
        name: 'Preset (overrides color)',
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
        hideGroup: (exampleState: any) => {
            return exampleState.isCustom === true;
        },
        values: [
            {
                name: 'ArrowRightCircleIcon',
                id: 'ArrowRightCircleIcon',
             },
             {
                 name: 'CogIcon',
                 id: 'CogIcon',
             },
             {
                 name: 'ClockIcon',
                 id: 'ClockIcon',
             },
             {
                 name: 'EmailIcon',
                 id: 'EmailIcon',
             },
             {
                 name: 'ExternalLinkIcon',
                 id: 'ExternalLinkIcon',
             },
             {
                name: 'DatabaseIcon',
                id: 'DatabaseIcon',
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
                name: 'ThumnsDownIcon',
                id: 'ThumbsDownIcon',
             },
             {
                 name: 'FilterIcon',
                 id: 'FilterIcon',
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
               name: 'UserIcon',
               id: 'UserIcon',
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
                name: 'HorizontalArrowIcon',
                id: 'HorizontalArrowIcon',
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
                name: 'CMLogoIcon',
                id: 'CMLogoIcon',
            },
            {
                name: 'InfoIcon',
                id: 'InfoIcon',
            },
            {
                name: 'LightbulbIcon',
                id: 'LightbulbIcon',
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
        name: 'Attributes',
        id: 'attributes',
        viewCategories: ['component-icon'],
        type: 'options',
        values: [
            {
                name: 'Custom icon',
                id: 'isCustom',
            },
            {
                name: 'isExactSize',
                id: 'isExactSize',
            }
        ],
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
                name: '#016a19 (green)',
                id: '#016a19',
            },
            {
                name: '#717a8a (grey)',
                id: '#717a8a',
            },
            {
                name: '#fb911b (orange)',
                id: '#fb911b',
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

const IconExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        viewCategory: 'component-icon',
        size: 'x-large',
        icon: 'InfoIcon',
        isCustom: false,
        color: 'currentColor',
        symbol: 'star',
        state: 'active',
        isExactSize: false,
        colorPreset: undefined,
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

    const {colorPreset} = exampleState;

    const IconByType: {[key: string]: any} = {
        // BackIcon,
        HorizontalArrowIcon,
        CloseDropdownIcon,
        OpenDropdownIcon,
        CalendarIcon,
        CloseIcon,
        CogIcon,
        CopyIcon,
        DeleteIcon,
        EditIcon,
        ExternalLinkIcon,
        HideIcon,
        PreviewIcon,
        TagIcon,
        DownloadIcon,
        OverflowIcon,
        SearchIcon,
        StarIcon,
        StarFilledIcon,
        ArrowDownIcon,
        CheckIcon,
        CautionIcon,
        CloseCircleIcon,
        InfoIcon,
        TickIcon,
        ListIcon,
        ThumbnailIcon,
        AddIcon,
        ResetIcon,
        RemoveIcon,
        UserIcon,
        UserCheckIcon,
        UserCrossIcon,
        FilterIcon,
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
        LightbulbIcon,
        TableIcon,
        DatabaseIcon,
        ThumbsUpIcon,
        ThumbsDownIcon,
    };

    const Tag = IconByType[exampleState.icon];

    const specialProps =
        exampleState.icon === 'TickIcon'
            ? {
                  isActive: true,
              }
            : {};

    const showIconOutput = () => (
        `<${exampleState.icon} ${exampleState.color !== 'currentColor' ? `
            color="${exampleState.color}"
            ` : ''}size="${exampleState.size}" ${exampleState.color !== 'currentColor' ? `
        `:''}${exampleState.isExactSize ? `isExactSize={${exampleState.isExactSize}}` : ``} />`
    );

    const showIconCode = `import React, {useState} from 'react';
import {Icon, ${exampleState.icon}} from '@cmds/icon';

const Example = () => {
    return (
        ${exampleState.isCustom ? `<Icon
            fill="none"
            size="${exampleState.size}"
            stroke="${exampleState.color}"
            isExactSize={${exampleState.isExactSize}}
            strokeWidth="2"
            viewBox="0 0 24 24"
        >
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </Icon>` : showIconOutput()}
    );
}

export {Example};`;

    const showMultiStateIconCode = `import React from 'react';
import {MultiStateIcon} from '@cmds/icon';

const Example = () => {
    return (
        <MultiStateIcon${exampleState.size ? `
            size="${exampleState.size}"` : '' } ${exampleState.state ? `
            state="${exampleState.state}"` : '' } ${exampleState.symbol ? `
            symbol="${exampleState.symbol}"` : '' }
            isExactSize={${exampleState.isExactSize}}
        />
    );
}

export {Example};`;

    const showCode = {
        'component-multi': showMultiStateIconCode,
        'component-icon': showIconCode,
    }

    const displayExample = {
        'component-icon':
            <Tag
                color={exampleState.color}
                size={exampleState.size}
                colorPreset={colorPreset !== 'none' ? colorPreset : undefined}
                isExactSize={exampleState.isExactSize}
                {...specialProps}
            />,
        'component-icon-custom':
            <Icon
                fill="none"
                size={exampleState.size}
                stroke={exampleState.color}
                isExactSize={exampleState.isExactSize}
                strokeWidth="2"
                viewBox="0 0 24 24"
            >
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </Icon>,
        'component-multi':
            <MultiStateIcon
                isExactSize={exampleState.isExactSize}
                size={exampleState.size}
                color={exampleState.color}
                state={exampleState.state}
                symbol={exampleState.symbol}
                {...specialProps}
            />,
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={exampleState.isCustom
                            ? displayExample['component-icon-custom']
                            : displayExample[exampleState.viewCategory]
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
                hiddenProps={['icon']}
                name={exampleState.icon}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={showCode[exampleState.viewCategory]}
            />
        </div>
    );
};

export {IconExamples};
