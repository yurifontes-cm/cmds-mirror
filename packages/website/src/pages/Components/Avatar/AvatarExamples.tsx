import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import { Avatar } from '@cmds/avatar';
import {Icon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Resizable} from 're-resizable';
/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Configuration',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Check Gravatar URL with fetch',
                id: 'gravatar',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasGravatar: false,
                    };
                },
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Large',
                id: 'large',
            },
        ],
    },
    {
        name: 'Name',
        id: 'name',
        type: 'union',
        values: [
            {
                name: 'None/empty',
                id: 'empty',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        customName: '',
                    };
                },
            },
            {
                name: '2 names',
                id: 'two-names',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        customName: '',
                    };
                },
            },
            {
                name: '3 names',
                id: 'three-names',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        customName: '',
                    };
                },
            },
            {
                name: 'Custom name',
                id: 'custom',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        customName: '',
                    };
                },
            },
        ],
    },
    {
        name: 'Custom name',
        id: 'customName',
        type: 'input',
        hideGroup: (exampleState: any) => {
            return exampleState.name !== 'custom';
        },
    },
    {
        name: 'Custom fallback',
        id: 'customFallback',
        type: 'union',
        values: [
            {
                name: 'Text',
                id: 'text',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasGravatar: false,
                        name: 'empty',
                    };
                },
            },
            {
                name: 'Icon',
                id: 'icon',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasGravatar: false,
                        name: 'empty',
                    };
                },
            },
            {
                name: 'None',
                id: 'none',
            },
        ],
    },
    {
        viewCategories: ['default'],
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Has Gravatar',
                id: 'hasGravatar',
                hideOption: (exampleState: any) => {
                    return exampleState.configuration === 'gravatar';
                },
            },
            {
                name: 'Active',
                id: 'isActive',
            },
        ],
    },
];

export const AvatarExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        viewCategory: 'default',
        size: 'base',
        name: 'empty',
        hasGravatar: true,
        isActive: true,
        customName: '',
        customFallback: 'none',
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
            filterKeys: [],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const HelpIcon = (
        <Icon
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            size="medium"
        >
            <path
                d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3m.08 4h.01"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Icon>
    );

    const panelLayoutStyle = {
        display: 'grid', 
        gridTemplateColumns: '1fr 250px'
    }

    const mappedOptions = {}

    const gravatarUrl = `https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70`;

    const shouldShowName = exampleState.name !== 'none';
    const shouldShowGravatar = exampleState.hasGravatar === true;
    const getCustomName = exampleState.customName;

    const getExampleName = {
        'empty': '',
        'custom': getCustomName,
        'two-names': 'Ryan Yu',
        'three-names': 'Krystalyn De Mesa',
    }

    const getCustomFallback = {
        'text': `N/A`,
        'icon': HelpIcon,
    }

    const getCustomFallbackCode = {
        'text': `"N/A"`,
        'icon': `{<HelpIcon />}`,
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={panelLayoutStyle}>
                    <ExampleRender
                        isResizable={true}
                        isFullWidth={true}
                        componentSlot={
                            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
                                <Avatar
                                    id="avatar-example"
                                    size={exampleState.size}
                                    name={shouldShowName ? getExampleName[exampleState.name] : undefined}
                                    avatarUrl={gravatarUrl}
                                    hasValidAvatarUrl={exampleState.hasGravatar}
                                    isActive={exampleState.isActive}
                                    customFallback={exampleState.customFallback !== 'none' ? getCustomFallback[exampleState.customFallback] : undefined}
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
                name="Avatar"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React${exampleState.viewCategory === 'gravatar' ? `, {useEffect}` : ''} from 'react';
import {Avatar} from '@cmds/avatar';

const Example = (${exampleState.viewCategory === 'gravatar' ? `{gravatarUrl}` : ''}) => {${exampleState.viewCategory === 'gravatar' ? `
    const [isUsingGravatar, setIsUsingGravatar] = useState(false);

    useEffect(() => {
        fetch(avatarUrl).then((res) => setIsUsingGravatar(res.status < 400));
    }, []);`
        : ''} ${exampleState.hasGravatar ? `
    const gravatarUrl = 'https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70';`
        : ''}

    return (
        <Avatar
            id="avatar-example" ${
                exampleState.size !== 'base' ? `
            size="${exampleState.size}"` : ''
                } ${shouldShowName ? `
            name="${getExampleName[exampleState.name]}"` : ''
                } ${shouldShowGravatar ? `
            avatarUrl={gravatarUrl}
            hasValidAvatarUrl={true}` : ''
                } ${exampleState.isActive !== true ? `
            isActive={false}` : ''
                } ${exampleState.viewCategory === 'gravatar' ? `
            hasValidAvatarUrl={isUsingGravatar}` : ''
                } ${exampleState.customFallback !== 'none' ? `
            customFallback=${getCustomFallbackCode[exampleState.customFallback]}` : ''}
        />
    );
}

export {Example};`}
            />
        </div>
    );
};
