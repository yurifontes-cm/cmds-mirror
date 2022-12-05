import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {CloseIcon, DownloadIcon, StarIcon, SearchIcon} from '@cmds/icon';
import {TooltipPopover} from '@cmds/tooltip';
import './OverflowMenuPreview.scss';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Menu position',
        id: 'position',
        type: 'select',
        values: [
            {
                name: 'Bottom center',
                id: 'bottom-center',
            },
            {
                name: 'Bottom left (default)',
                id: 'bottom-left',
            },
            {
                name: 'Bottom right',
                id: 'bottom-right',
            },
            {
                name: 'Middle left',
                id: 'right-middle',
            },
            {
                name: 'Middle right',
                id: 'left-middle',
            },
            {
                name: 'Top center',
                id: 'top-center',
            },
            {
                name: 'Top right',
                id: 'top-right',
            },
        ],
    },
    {
        name: 'Menu minimum width',
        id: 'minWidth',
        type: 'select',
        values: [
            {
                name: 'Default (255px)',
                id: 'default',
            },
            {
                name: '20rem',
                id: '20rem',
            },
            {
                name: '30vw',
                id: '30vw',
            },
            {
                name: 'Auto',
                id: 'auto',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Divider after a menu item',
                id: 'hasDivider',
                enableRule: (event: any, exampleState: any) => {
                    return exampleState.hasDivider === false ? {
                        hasDestructiveAction: true,
                    } : {
                        hasDestructiveAction: false
                    }
                },
            },
            {
                name: 'Disabled item',
                id: 'hasDisabledItem',
                enableRule: (event: any, exampleState: any) => {
                    return exampleState.hasTooltipPopover === true ? {
                        hasTooltipPopover: false,
                    } : {}
                },
            },
            {
                name: 'Disabled item has tooltip',
                id: 'hasTooltipPopover',
                hideOption: (exampleState: any) => {
                    return (exampleState.isLinkNewWindow === true || exampleState.hasDisabledItem === false);
                }
            },
            {
                name: 'With links opening new window',
                id: 'isLinkNewWindow',
                hideOption: (exampleState: any) => {
                    return exampleState.hasTooltipPopover === true;
                }
            },
            {
                name: 'Custom trigger',
                id: 'hasCustomTrigger',
            },
            {
                name: 'Has destructive action',
                id: 'hasDestructiveAction',
                enableRule: (event: any, exampleState: any) => {
                    return exampleState.hasDestructiveAction === false ? {
                        hasDivider: true,
                    } : {
                        hasDivider: false,
                    }
                },
            },
            {
                name: 'Open / close callbacks',
                id: 'hasOpenClose',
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

const OverflowMenuExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        position: 'bottom-left',
        isActive: false,
        hasCustomTrigger: false,
        minWidth: 'default',
        hasDisabledItem: false,
        hasTooltipPopover: false,
        hasDivider: true,
        hasDestructiveAction: true,
        hasOpenClose: false,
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

    const codeSample = {
        isLinkNewWindow: `
            <OverflowMenuItem
                id="example-item-1"
                href="https://campaignmonitor.com/"
                isLinkNewWindow={true} ${
                    exampleState.hasDisabledItem
                        ? `
                isDisabled={true}`
                        : ''
                }${
                    exampleState.hasDivider
                        ? `
                hasDivider={true}`
                        : ''
                }
            >
                Campaign Monitor
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-2"
                href="https://cmds.campmon.com/"
                isLinkNewWindow={true}
            >
                CMDS docs
            </OverflowMenuItem>
            <OverflowMenuItem ${
                exampleState.hasDestructiveAction
                        ? `
                isDestructiveAction={true}`
                        : ''
            }
                id="example-item-3"
                href="https://cssguide.campmon.com/"
                isLinkNewWindow={true}
            >
                CSS Guide
            </OverflowMenuItem>`,
        isButtons: `
            <OverflowMenuItem
                id="example-item-1"
                onClick={() => console.log('Copy')}
            >
                Copy
            </OverflowMenuItem>
            <OverflowMenuItem
                id="example-item-2" ${
                    exampleState.hasDivider
                        ? `
                hasDivider={true}`
                        : ''
                } ${
                    exampleState.hasDisabledItem
                        ? `
                isDisabled={true}`
                        : ''
                }
                onClick={() => console.log('Rename')}
            >
                Rename
            </OverflowMenuItem> ${
                exampleState.hasDestructiveAction
                        ? `
            <OverflowMenuItem
                isDestructiveAction={true}
                id="example-item-3"
                onClick={() => console.log('Delete')}
            >
                Delete
            </OverflowMenuItem>`
                        : ''}`,
        isCustom: `
            <OverflowMenuItem
                id="example-item-1"
                onClick={() => console.log('Copy')}
            >
                Copy
            </OverflowMenuItem>
            <CustomOverflowMenuItem
                id="example-item-2"
                isDisabled={true} ${
                    exampleState.hasDivider
                        ? `
                hasDivider={true}`
                        : ''}
                onClick={() => console.log('Rename')}
            >
                Rename
            </CustomOverflowMenuItem> ${
                exampleState.hasDestructiveAction
                        ? `
            <OverflowMenuItem
                isDestructiveAction={true}
                id="example-item-3"
                onClick={() => console.log('Delete')}
            >
                Delete
            </OverflowMenuItem>` : ''}`,
    }

    const codeSampleTooltip = `const CustomOverflowMenuItem = (overflowItemProps) => {
    const {children, ...itemProps} = overflowItemProps;

    return (
        <div className="c-custom-overflowmenu-item">
            <div className="c-custom-overflowmenu-item__tooltip">
                <TooltipPopover
                    type="infotip"
                    textAlign="left"
                    id="example-tooltip-click-outside"
                    arrowPosition="left-middle"
                    width="auto"
                >
                    This option is not currently available
                </TooltipPopover>
            </div>
            <OverflowMenuItem {...itemProps}>{children}</OverflowMenuItem>
        </div>
    );
}`;

    const showDisabledItem = (itemText: string) => {
        const menuItem = (
            <OverflowMenuItem
                id="example-item-2"
                hasDivider={exampleState.hasDivider}
                isDisabled={exampleState.hasDisabledItem ? true : undefined}
                onClick={() => console.log('Rename')}>
                {itemText}
            </OverflowMenuItem>
        );

        return exampleState.hasTooltipPopover ? (
            <div className="c-custom-overflowmenu-item">
                <div className="c-custom-overflowmenu-item__tooltip">
                    <TooltipPopover
                        type="infotip"
                        textAlign="left"
                        id="example-tooltip-click-outside"
                        arrowPosition="left-middle"
                        width="auto"
                    >
                        This option is not currently available
                    </TooltipPopover>
                </div>
                {menuItem}
            </div>
        ) : menuItem;
    }

    const openCloseCallbacks = exampleState.hasOpenClose ? {
        onOpen: () => {
            console.log('OverflowMenu opened!');
        },
        onClose: () => {
            console.log('OverflowMenu closed!');
        },
    } : {};

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <OverflowMenu
                                id="example-overflow-menu"
                                {...openCloseCallbacks}
                                {...{
                                    isActive: exampleState.isActive,
                                    position: exampleState.position,
                                    minWidth: exampleState.minWidth !== 'default' ? exampleState.minWidth : undefined,
                                }}
                                buttonSlot={
                                    exampleState.hasCustomTrigger ? (
                                        <button>
                                            <SearchIcon />
                                        </button>
                                    ) : (
                                        undefined
                                    )
                                }>
                                {exampleState.isLinkNewWindow ? (
                                    <React.Fragment>
                                        <OverflowMenuItem
                                            id="example-item-1"
                                            href="https://campaignmonitor.com/"
                                            isLinkNewWindow={true}
                                            isDisabled={exampleState.hasDisabledItem ? true : undefined}
                                            hasDivider={exampleState.hasDivider}>
                                            Campaign Monitor
                                        </OverflowMenuItem>
                                        <OverflowMenuItem
                                            id="example-item-2"
                                            href="https://cmds.campmon.com/"
                                            isLinkNewWindow={true}>
                                            CMDS docs
                                        </OverflowMenuItem>
                                        <OverflowMenuItem
                                            isDestructiveAction={exampleState.hasDestructiveAction}
                                            id="example-item-3"
                                            href="https://cssguide.campmon.com/"
                                            isLinkNewWindow={true}>
                                            CSS Guide
                                        </OverflowMenuItem>
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <OverflowMenuItem
                                            id="example-item-1"
                                            onClick={() => console.log('Copy')}>
                                            Copy
                                        </OverflowMenuItem>
                                        {showDisabledItem('Rename')}
                                        {exampleState.hasDestructiveAction &&
                                            <OverflowMenuItem
                                                isDestructiveAction={true}
                                                id="example-item-3"
                                                onClick={() => console.log('Delete')}>
                                                Delete
                                            </OverflowMenuItem>
                                        }
                                    </React.Fragment>
                                )}
                            </OverflowMenu>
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
                hiddenProps={['isLinkNewWindow', 'hasDivider', 'isActive']}
                name="OverflowMenu"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu'; ${exampleState.hasTooltipPopover ? `
import {TooltipPopover} from '@cmds/tooltip';

${codeSampleTooltip}` : ``}

const Example = () => {
    return (
        <OverflowMenu ${
            exampleState.hasCustomTrigger
                ? `
            buttonSlot={<button><SearchIcon /></button>}`
                : ``
        }${exampleState.hasOpenClose ? `
        onOpen={() => { console.log('OverflowMenu opened!') }}
        onClose={() => { console.log('OverflowMenu closed!') }}`: ``} ${
            exampleState.minWidth !== 'default'
                ? `
            minWidth="${exampleState.minWidth}"`
                : ''}
            id="example-overflow"
            position="${exampleState.position}"
        > ${
            exampleState.isLinkNewWindow
                ? `${codeSample.isLinkNewWindow}`
                : ``
        } ${
            exampleState.hasTooltipPopover && !exampleState.isLinkNewWindow
                ? `${codeSample.isCustom}`
                : ``
        } ${
            !exampleState.hasTooltipPopover && !exampleState.isLinkNewWindow
                ? `${codeSample.isButtons}`
                : ``
        }
        </OverflowMenu>
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {OverflowMenuExamples};
