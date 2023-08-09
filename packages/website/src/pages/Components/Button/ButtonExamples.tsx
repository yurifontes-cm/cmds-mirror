import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Select} from '@cmds/select';
import {Button, IconButton, FilterButton} from '@cmds/button';
import {FilterIcon, DeleteIcon, HorizontalArrowIcon, ExternalLinkIcon, OverflowIcon} from '@cmds/icon';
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
                name: 'Button',
                id: 'button',
                enableRule: (event: any, exampleState: any) => {
                    if (exampleState.appearance === 'simple' || exampleState.appearance === 'none') {
                        return {appearance: 'flat-primary'};
                    }
                },
            },
            {
                name: 'IconButton',
                id: 'iconButton',
                enableRule: (event: any, exampleState: any) => {
                    if (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.appearance === 'outline' ||
                        exampleState.appearance === 'text'
                    ) {
                        return {appearance: 'secondary'};
                    }
                },
            },
            {
                name: 'FilterButton',
                id: 'filterButton',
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
                name: 'Flat Primary (Button default)',
                id: 'flat-primary',
                default: true,
            },
            {
                name: 'Secondary',
                id: 'secondary',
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
                name: 'Outline',
                id: 'outline',
                hideOption: (controlState: any) => {
                    return controlState.viewCategory === 'iconButton';
                },
            },
            {
                name: 'Text',
                id: 'text',
                hideOption: (controlState: any) => {
                    return controlState.viewCategory === 'iconButton';
                },
            },
            {
                name: 'None (IconButton default)',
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
        hideGroup: (controlState: any) => {
            return controlState.icon !== 'none';
        },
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
        id: 'icon',
        viewCategories: ['button'],
        hideGroup: (controlState: any) => {
            return controlState.size === 'small';
        },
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
        name: 'Disabled',
        id: 'disabled',
        viewCategories: ['button', 'iconButton'],
        viewSubCategories: ['flat-primary', 'secondary', 'none', 'simple'],
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
                hideOption: (exampleState: any) => {
                    return exampleState.isLoading === true;
                },
            },
        ],
    },
    {
        name: 'Display',
        id: 'display',
        type: 'options',
        values: [
            {
                name: 'Block (most visible on ‘none’ appearance)',
                id: 'isBlock',
                hideOption: (exampleState: any) => {
                    return exampleState.viewCategory !== 'iconButton';
                },
            },
        ],
    },
    {
        name: 'Loading',
        id: 'loading',
        viewCategories: ['button'],
        viewSubCategories: ['flat-primary', 'secondary', 'small'],
        type: 'options',
        values: [
            {
                name: 'Loading',
                id: 'isLoading',
                hideOption: (exampleState: any) => {
                    return exampleState.size === 'small';
                },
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

const ButtonExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'flat-primary',
        size: 'large',
        icon: 'none',
        viewCategory: 'button',
        isBlock: false,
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

    const [filterButtonText, setFilterButtonText] = useState('Filter coffee');
    const [isFiltered, setIsFiltered] = useState(false);

    const buttonText = (appearance: string) => {
        let buttonText = '';
        switch (appearance) {
            case 'primary':
                buttonText = 'Send a test campaign';
                break;
            case 'secondary':
                buttonText = 'Add new field';
                break;
            default:
                buttonText = 'Send a test campaign';
        }

        return buttonText;
    };

    const showSelect = () => {
        return (
            <Select
                id="example-icon-button-select"
                label="Define a rule based on"
                hideLabel={true}>
                <option value="a">Subscriber details</option>
                <option value="b">Specific campaign activity</option>
                <option value="c">Specific journey activity</option>
                <option value="d">Engagement segment</option>
                <option value="e">Custom fields</option>
            </Select>
        );
    }

    const showButton = {
        button: (
            <Button
                {...{
                    appearance: exampleState.appearance,
                    size: exampleState.size,
                    disabled: exampleState.disabled,
                    isLoading: exampleState.isLoading,
                    hasFocusVisible: exampleState.hasFocusVisible,
                }}
                id="example"
                iconSlotLeft={exampleState.icon === 'left' && <HorizontalArrowIcon size="16" />}
                iconSlotRight={exampleState.icon === 'right' && <ExternalLinkIcon size="16" />}>
                {buttonText(exampleState.appearance)}
            </Button>
        ),
        iconButton: (
            <React.Fragment>
                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small cmds-g-layout-vertical-center">
                    {showSelect()}
                    <div>
                        <IconButton
                            appearance={exampleState.appearance}
                            disabled={exampleState.disabled}
                            id="example-icon-button"
                            onClick={() => {}}
                            iconTitle="Close this thing"
                            hasFocusVisible={exampleState.hasFocusVisible}
                            isBlock={exampleState.isBlock}>
                            {exampleState.appearance === 'none' ? <DeleteIcon size="20" /> : <OverflowIcon size="16" />}
                        </IconButton>
                    </div>
                </div>
            </React.Fragment>
        ),
        filterButton: (
            <FilterButton
                id="example-button"
                iconSlot={<FilterIcon size="20" />}
                isFilterActive={isFiltered}
                onClick={() => [setFilterButtonText('Ordered!'), setIsFiltered(true)]}
                onClear={() => [setFilterButtonText('Filter coffee'), setIsFiltered(false)]}
                hasFocusVisible={exampleState.hasFocusVisible}>
                {filterButtonText}
            </FilterButton>
        ),
    };

    const codeSample = {
        button: `import React from 'react';
import {Button} from '@cmds/button'; ${
            exampleState.icon === 'left'
                ? `
import {HorizontalArrowIcon} from '@cmds/icon';`
                : ''
        } ${
            exampleState.icon === 'right'
                ? `
import {ExternalLinkIcon} from '@cmds/icon';`
                : ''
        }

const Example = () => {
    return (
        <Button
            id="example-button"
            appearance="${exampleState.appearance}"${
            exampleState.disabled
                ? `
            disabled={${exampleState.disabled}}`
                : ''
        }${
            exampleState.hasFocusVisible
                ? `
            hasFocusVisible={true}`
                : ''
        }
            onClick={() => { console.log('do something')}}${
                exampleState.isLoading
                    ? `
            isLoading={${exampleState.isLoading}}`
                    : ''
            }
            size="${exampleState.size}" ${
            exampleState.icon === 'left'
                ? `
            iconSlotLeft={<HorizontalArrowIcon size="16" />}`
                : ''
        } ${
            exampleState.icon === 'right'
                ? `
            iconSlotRight={<ExternalLinkIcon size="16" />}`
                : ''
        }
        >
            ${buttonText(exampleState.appearance)}
        </Button>
    );
}`,
        iconButton: `import React from 'react';
import {IconButton} from '@cmds/button';
import {DeleteIcon} from '@cmds/icon';

const Example = () => {
    return (
        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
            <CustomSelect />
            <div>
                <IconButton
                    appearance="${exampleState.appearance}"
                    id="example-icon-button"
                    onClick={() => { console.log('icon clicked') }}
                    iconTitle="Close this thing" ${
                        exampleState.disabled
                            ? `
                    disabled={true}`
                            : ''
                    }${
                    exampleState.hasFocusVisible
                        ? `
                    hasFocusVisible={true}`
                        : ''
                    }${
                    exampleState.isBlock
                        ? `
                    isBlock={true}`
                        : ''
                }
                >
                    ${exampleState.appearance === 'none' ? `<DeleteIcon size="20" />` : `<OverflowIcon size="16" />`}
                </IconButton>
            </div>
        </div>
    );
}`,
        filterButton: `import React from 'react';
import {FilterButton} from '@cmds/button';
import {FilterIcon} from '@cmds/icon';

const Example = () => {

    const [filterButtonText, setFilterButtonText] = useState('Filter coffee');
    const [isFiltered, setIsFiltered] = useState(false);

    return (
        <FilterButton
            id="example-button"
            iconSlot={
                <FilterIcon size="20" />
            }
            isFilterActive={isFiltered}
            onClick={() => [
                setFilterButtonText('Ordered!'),
                setIsFiltered(true),
            ]}
            onClear={() => [
                setFilterButtonText('Filter coffee'),
                setIsFiltered(false),
            ]}${
                exampleState.hasFocusVisible
                    ? `
            hasFocusVisible={true}`
                    : ''
            }
        >
            {filterButtonText}
        </FilterButton>
    );
}`,
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        minWidth={300}
                        componentSlot={showButton[exampleState.viewCategory]}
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
                name="Button"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`${codeSample[exampleState.viewCategory]}

export {Example};`}
            />
        </div>
    );
};

export {ButtonExamples};
