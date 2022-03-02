import React, {Component, useState} from 'react';
import {OverflowMenu, OverflowMenuItem} from '../src';
import {CloseIcon, DownloadIcon, StarIcon, SearchIcon} from '@cmds/icon';
import {Tooltip, TooltipPopover} from '@cmds/tooltip';

type State = {
    isActive: boolean;
};

interface Props {
    children: RenderCallback;
}

type RenderProps = {
    isActive: boolean;
};

type RenderCallback = (args: RenderProps) => JSX.Element;

class StateContainer extends React.PureComponent<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            isActive: true,
        };
    }

    render() {
        const {children: render} = this.props;
        const {isActive} = this.state;

        return render({
            isActive,
        });
    }
}

const CustomOverflowMenuItem = (overflowItemProps) => {
    const {children, ...restProps} = overflowItemProps;

    return (
        <div className="c-custom-overflowmenu-item">
            <div className="c-custom-overflowmenu-item__tooltip">
                <TooltipPopover
                    type="infotip"
                    textAlign="left"
                    id="example-tooltip-click-outside"
                    arrowPosition="left-middle">
                    Click outside the tooltip to dismiss
                </TooltipPopover>
            </div>
            <OverflowMenuItem {...restProps}>{children}</OverflowMenuItem>
        </div>
        )

}

export const staticExamples = [
    {
        name: 'Focus trigger/Do not focus trigger',
        category: 'Trigger',
        component: () => (
            <div style={{display: 'grid', gridGap: '1rem', gridTemplateColumns:'auto auto', justifyContent: 'center', justifyItems: 'center'}}>
                <p style={{gridColumn: '1 / span 2'}}>Should focus trigger after menu item select</p>
                <div>
                    <OverflowMenu id="default-trigger">
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Move</OverflowMenuItem>
                        <OverflowMenuItem>Click me</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                </div>
                <div>
                    <OverflowMenu id="custom-trigger" buttonSlot={<button>Hi</button>}>
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Move</OverflowMenuItem>
                        <OverflowMenuItem>Click me</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                </div>
                <p style={{gridColumn: '1 / span 2'}}>Should NOT focus trigger after menu item select</p>
                <div>
                    <OverflowMenu id="default-trigger" shouldFocusTriggerOnMenuItemSelect={false}>
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Move</OverflowMenuItem>
                        <OverflowMenuItem>Click me</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                </div>
                <div>
                    <OverflowMenu id="custom-trigger" shouldFocusTriggerOnMenuItemSelect={false} buttonSlot={<button>Hi</button>}>
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Move</OverflowMenuItem>
                        <OverflowMenuItem>Click me</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                </div>
            </div>
        ),
    },
    {
        name: 'Bottom viewport',
        category: 'Viewport',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <div style={{minHeight: '95vh'}}></div>
                <OverflowMenu id="yup">
                    <OverflowMenuItem>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem>Move</OverflowMenuItem>
                    <OverflowMenuItem>Click me</OverflowMenuItem>
                    <OverflowMenuItem>Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Tall container',
        category: 'Viewport',
        component: () => (
            <div style={{minHeight: '200vh', padding: '0 15rem'}}>
                <OverflowMenu id="yup">
                    <OverflowMenuItem>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem>Move</OverflowMenuItem>
                    <OverflowMenuItem>Click me</OverflowMenuItem>
                    <OverflowMenuItem>Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Offset collisions',
        category: 'Viewport',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <div style={{minHeight: '95vh'}}></div>
                <OverflowMenu id="yup" offsetHorizontal={50} offsetVertical={50}>
                    <OverflowMenuItem>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem>Move</OverflowMenuItem>
                    <OverflowMenuItem>Click me</OverflowMenuItem>
                    <OverflowMenuItem>Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Multiple',
        component: () => {
            return (
                <div style={{padding: '0 15rem'}}>
                    <OverflowMenu id="123">
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Move</OverflowMenuItem>
                        <OverflowMenuItem>Click me</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <OverflowMenu id="456">
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Move</OverflowMenuItem>
                        <OverflowMenuItem>Click me</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                </div>
            );
        },
    },
    {
        name: 'Focus keyboard test',
        component: () => (
            <div style={{display: 'flex', padding: '5rem 10rem'}}>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="key-menu-1" position="bottom-left" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>1</div>
                </div>
                <button>Some button that takes focus</button>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="key-menu-2" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>2</div>
                </div>
                <button>Some button that takes focus</button>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="key-menu-3" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>3</div>
                </div>
                <button>Some button that takes focus</button>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="key-menu-4" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>4</div>
                </div>
                <button>Some button that takes focus</button>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="key-menu-5" offsetVertical={20}>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(top center)</div>
                </div>
                <button>Some button that takes focus</button>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="key-menu-6" offsetHorizontal={20} offsetVertical={-5}>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>5</div>
                </div>
            </div>
        ),
    },
];
