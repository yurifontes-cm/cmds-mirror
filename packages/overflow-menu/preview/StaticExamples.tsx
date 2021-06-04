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
        name: 'Default',
        component: () => (
            <div>
                <div style={{display: 'flex', padding: '10rem'}}>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-1" position="bottom-left">
                            <CustomOverflowMenuItem>Duplicate</CustomOverflowMenuItem>
                            <OverflowMenuItem>Delete</OverflowMenuItem>
                            <OverflowMenuItem>Move</OverflowMenuItem>
                            <OverflowMenuItem>Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(bottom left)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-2" position="bottom-right">
                            <OverflowMenuItem>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem>Delete</OverflowMenuItem>
                            <OverflowMenuItem>Move</OverflowMenuItem>
                            <OverflowMenuItem>Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(bottom right)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-3" position="top-left">
                            <OverflowMenuItem>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem>Delete</OverflowMenuItem>
                            <OverflowMenuItem>Move</OverflowMenuItem>
                            <OverflowMenuItem>Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(top left)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-4" position="left-middle">
                            <OverflowMenuItem>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem>Delete</OverflowMenuItem>
                            <OverflowMenuItem>Move</OverflowMenuItem>
                            <OverflowMenuItem>Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(left middle)</div>
                    </div>
                </div>
                <div style={{display: 'flex', padding: '10rem'}}>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-5" position="right-middle">
                            <OverflowMenuItem>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem>Delete</OverflowMenuItem>
                            <OverflowMenuItem>Move</OverflowMenuItem>
                            <OverflowMenuItem>Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(right middle)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-6" position="top-right">
                            <OverflowMenuItem>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem>Delete</OverflowMenuItem>
                            <OverflowMenuItem>Move</OverflowMenuItem>
                            <OverflowMenuItem>Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(top right)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-7" position="top-center">
                            <OverflowMenuItem>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem>Delete</OverflowMenuItem>
                            <OverflowMenuItem>Move</OverflowMenuItem>
                            <OverflowMenuItem>Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(top center)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-8" position="bottom-center">
                            <OverflowMenuItem>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem>Delete</OverflowMenuItem>
                            <OverflowMenuItem>Move</OverflowMenuItem>
                            <OverflowMenuItem>Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(bottom center)</div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Custom button',
        category: 'Trigger',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu buttonSlot={<button>Hi</button>} id="yup">
                    <OverflowMenuItem>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem>Move</OverflowMenuItem>
                    <OverflowMenuItem>Click me</OverflowMenuItem>
                    <OverflowMenuItem>Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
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
        name: 'Trigger with icon',
        category: 'Trigger',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu
                    buttonSlot={
                        <button>
                            <SearchIcon />
                        </button>
                    }
                    id="yup">
                    <OverflowMenuItem>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem>Move</OverflowMenuItem>
                    <OverflowMenuItem>Click me</OverflowMenuItem>
                    <OverflowMenuItem>Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Fully custom trigger',
        category: 'Trigger',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu
                    buttonSlot={
                        <button className="jimmy">
                            <span style={{display: 'flex'}}>
                                <span>
                                    <SearchIcon />
                                </span>{' '}
                                <span style={{marginLeft: '8px'}}>Show me stuff</span>
                            </span>
                        </button>
                    }
                    id="yup">
                    <OverflowMenuItem>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem>Move</OverflowMenuItem>
                    <OverflowMenuItem>Click me</OverflowMenuItem>
                    <OverflowMenuItem>Delete</OverflowMenuItem>
                </OverflowMenu>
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
        name: 'Passing `isActive` prop',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu isActive={true} id="stuff">
                    <OverflowMenuItem href="https://campaignmonitor.com/">help! I am a link to CM</OverflowMenuItem>
                    <OverflowMenuItem href="https://cmds.campmon.com/">CMDS docs</OverflowMenuItem>
                    <OverflowMenuItem onClick={() => console.log('Ooooo HELLLo')}>
                        button will console log ⚡️
                    </OverflowMenuItem>
                    <OverflowMenuItem href="https://cmds.campmon.com/" onClick={() => console.log('Ooooo HELLLo')}>
                        should be button if I add link and onClick
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: '`isActive` with state container',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <StateContainer>
                    {(isActive) => (
                        <OverflowMenu id="stuff" isActive={isActive}>
                            <OverflowMenuItem href="https://campaignmonitor.com/">
                                help! I am a link to CM
                            </OverflowMenuItem>
                            <OverflowMenuItem href="https://cmds.campmon.com/">CMDS docs</OverflowMenuItem>
                            <OverflowMenuItem onClick={() => console.log('Ooooo HELLLo')}>
                                button will console log ⚡️
                            </OverflowMenuItem>
                            <OverflowMenuItem
                                href="https://cmds.campmon.com/"
                                onClick={() => console.log('Ooooo HELLLo')}>
                                should be button if I add link and onClick
                            </OverflowMenuItem>
                        </OverflowMenu>
                    )}
                </StateContainer>
            </div>
        ),
    },
    {
        name: 'Applying links and buttons',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu id="stuff">
                    <OverflowMenuItem href="https://campaignmonitor.com/" isLinkNewWindow={true}>
                        help! I am a link to CM
                    </OverflowMenuItem>
                    <OverflowMenuItem href="https://cmds.campmon.com/">CMDS docs</OverflowMenuItem>
                    <OverflowMenuItem onClick={() => console.log('Ooooo HELLLo')}>
                        button will console log ⚡️
                    </OverflowMenuItem>
                    <OverflowMenuItem href="https://cmds.campmon.com/" onClick={() => console.log('Ooooo HELLLo')}>
                        should be button if I add link and onClick
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Destructive action',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu id="campaigns">
                    <OverflowMenuItem href="https://cmds.campmon.com/">Duplicate</OverflowMenuItem>
                    <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>
                        Run a design and spam test
                    </OverflowMenuItem>
                    <OverflowMenuItem
                        isDestructiveAction={true}
                        onClick={(event) => {
                            // event!.preventDefault();
                            console.log('Delete!');
                        }}>
                        Delete
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Links in new window',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu id="campaigns">
                    <OverflowMenuItem href="https://cmds.campmon.com/" isLinkNewWindow={true}>
                        Duplicate
                    </OverflowMenuItem>
                    <OverflowMenuItem href="https://cmds.campmon.com/" isLinkNewWindow={true}>
                        Run a design and spam test
                    </OverflowMenuItem>
                    <OverflowMenuItem href="https://cmds.campmon.com/" isLinkNewWindow={true}>
                        Delete
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'With offsets',
        component: () => (
            <div style={{display: 'flex', padding: '5rem 10rem'}}>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-1" position="bottom-left" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(bottom left)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-2" position="bottom-right" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(bottom right)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-3" position="top-left" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem>Duplicate</OverflowMenuItem>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(top left)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-4" position="top-right" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(top right)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-5" position="top-center" offsetVertical={20}>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(top center)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-6" position="bottom-center" offsetHorizontal={20} offsetVertical={-5}>
                        <OverflowMenuItem>Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(bottom center)</div>
                </div>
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
        name: 'Default',
        category: 'With icons',
        component: () => (
            <div style={{padding: '0 25rem'}}>
                <OverflowMenu id="icons">
                    <OverflowMenuItem iconSlot={<StarIcon size="24" />}>Favorite</OverflowMenuItem>
                    <OverflowMenuItem iconSlot={<SearchIcon size="24" />}>Magnify that shit</OverflowMenuItem>
                    <OverflowMenuItem iconSlot={<DownloadIcon size="24" />}>Download that shit</OverflowMenuItem>
                    <OverflowMenuItem isDestructiveAction={true} iconSlot={<CloseIcon size="24" />}>
                        Cancel and move to drafts
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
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
    {
        name: 'Default',
        category: 'With Divider',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu id="with-divider">
                    <OverflowMenuItem hasDivider={true}>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem>Move</OverflowMenuItem>
                    <OverflowMenuItem hasDivider={true}>Click me</OverflowMenuItem>
                    <OverflowMenuItem>Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Default',
        category: 'Accessibility',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu menuTitle="Campaigns" id="yup">
                    <OverflowMenuItem>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem>Move</OverflowMenuItem>
                    <OverflowMenuItem>Click me</OverflowMenuItem>
                    <OverflowMenuItem>Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Default',
        category: 'Disabled',
        component: () => (
            <div style={{padding: '0 25rem'}}>
                <OverflowMenu id="icons">
                    <OverflowMenuItem iconSlot={<StarIcon size="24" />} isDisabled={true}>
                        Disabled Button
                    </OverflowMenuItem>
                    <OverflowMenuItem
                        iconSlot={<SearchIcon size="24" />}
                        href="https://campaignmonitor.com"
                        isDisabled={true}>
                        Disabled Link
                    </OverflowMenuItem>
                    <OverflowMenuItem iconSlot={<SearchIcon size="24" />} href="https://campaignmonitor.com">
                        Enabled Links
                    </OverflowMenuItem>
                    <OverflowMenuItem iconSlot={<SearchIcon size="24" />}>Magnify that shit</OverflowMenuItem>
                    <OverflowMenuItem iconSlot={<DownloadIcon size="24" />}>Download that shit</OverflowMenuItem>
                    <OverflowMenuItem isDestructiveAction={true} iconSlot={<CloseIcon size="24" />}>
                        Cancel and move to drafts
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
];
