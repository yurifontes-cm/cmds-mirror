import React, {Component, useState} from 'react';
import {OverflowMenu, OverflowMenuItem} from '../src';
import {CloseIcon, DownloadIcon, StarIcon, SearchIcon} from '@cmds/icon';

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

const examples = [
    {
        name: 'Default',
        component: () => (
            <div>
                <div style={{display: 'flex', padding: '10rem'}}>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-1" position="bottom-left">
                            <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3">Move</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-4">Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(bottom left)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-2" position="bottom-right">
                            <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3">Move</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-4">Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(bottom right)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-3" position="top-left">
                            <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3">Move</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-4">Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(top left)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-4" position="left-middle">
                            <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3">Move</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-4">Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(left middle)</div>
                    </div>
                </div>
                <div style={{display: 'flex', padding: '10rem'}}>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-5" position="right-middle">
                            <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3">Move</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-4">Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(right middle)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-6" position="top-right">
                            <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3">Move</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-4">Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(top right)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-7" position="top-center">
                            <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3">Move</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-4">Something else</OverflowMenuItem>
                        </OverflowMenu>
                        <div style={{paddingTop: '1rem'}}>(top center)</div>
                    </div>
                    <div style={{width: '25%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <OverflowMenu id="menu-8" position="bottom-center">
                            <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3">Move</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-4">Something else</OverflowMenuItem>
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
                    <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3">Click me</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
                </OverflowMenu>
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
                            <SearchIcon size="16" />
                        </button>
                    }
                    id="yup">
                    <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3">Click me</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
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
                    <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3">Click me</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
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
                    <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3">Click me</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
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
                    <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3">Click me</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
    {
        name: 'Passing `isActive` prop',
        component: () => (
            <div style={{padding: '0 15rem'}}>
                <OverflowMenu isActive={true} id="stuff">
                    <OverflowMenuItem id="example-item-1" href="https://campaignmonitor.com/">help! I am a link to CM</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2" href="https://cmds.campmon.com/">CMDS docs</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3" onClick={() => console.log('Ooooo HELLLo')}>
                        button will console log ⚡️
                    </OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4" href="https://cmds.campmon.com/" onClick={() => console.log('Ooooo HELLLo')}>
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
                            <OverflowMenuItem id="example-item-1" href="https://campaignmonitor.com/">
                                help! I am a link to CM
                            </OverflowMenuItem>
                            <OverflowMenuItem id="example-item-2" href="https://cmds.campmon.com/">CMDS docs</OverflowMenuItem>
                            <OverflowMenuItem id="example-item-3" onClick={() => console.log('Ooooo HELLLo')}>
                                button will console log ⚡️
                            </OverflowMenuItem>
                            <OverflowMenuItem
                                id="example-item-4"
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
                    <OverflowMenuItem id="example-item-1" href="https://campaignmonitor.com/" isLinkNewWindow={true}>help! I am a link to CM</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2" href="https://cmds.campmon.com/">CMDS docs</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3" onClick={() => console.log('Ooooo HELLLo')}>
                        button will console log ⚡️
                    </OverflowMenuItem>
                    <OverflowMenuItem  id="example-item-4" href="https://cmds.campmon.com/" onClick={() => console.log('Ooooo HELLLo')}>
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
                    <OverflowMenuItem id="example-item-1" href="https://cmds.campmon.com/">Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2" onClick={() => console.log('Run a design and spam test')}>
                        Run a design and spam test
                    </OverflowMenuItem>
                    <OverflowMenuItem
                        id="example-item-3"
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
                    <OverflowMenuItem id="example-item-1" href="https://cmds.campmon.com/" isLinkNewWindow={true}>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2" href="https://cmds.campmon.com/" isLinkNewWindow={true}>
                        Run a design and spam test
                    </OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3" href="https://cmds.campmon.com/" isLinkNewWindow={true}>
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
                        <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(bottom left)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-2" position="bottom-right" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(bottom right)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-3" position="top-left" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-2">Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(top left)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-4" position="top-right" offsetHorizontal={10} offsetVertical={10}>
                        <OverflowMenuItem id="example-item-1">Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(top right)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-5" position="top-center" offsetVertical={20}>
                        <OverflowMenuItem id="example-item-1">Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <div style={{paddingTop: '1rem'}}>(top center)</div>
                </div>
                <div style={{width: '10rem', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <OverflowMenu id="menu-6" position="bottom-center" offsetHorizontal={20} offsetVertical={-5}>
                        <OverflowMenuItem id="example-item-1">Delete</OverflowMenuItem>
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
                        <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-3">Click me</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
                    </OverflowMenu>
                    <OverflowMenu id="456">
                        <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-3">Click me</OverflowMenuItem>
                        <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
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
                    <OverflowMenuItem id="example-item-1" iconSlot={<StarIcon size="24" />}>Favorite</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2" iconSlot={<SearchIcon size="24" />}>Magnify that shit</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3" iconSlot={<DownloadIcon size="24" />}>Download that shit</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4" isDestructiveAction={true} iconSlot={<CloseIcon size="24" />}>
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
                            id="example-item-1"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-2"
                            onClick={() => {
                                console.log('delete clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-3"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-4"
                            onClick={() => {
                                console.log('delete clicked');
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
                            id="example-item-1"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-2"
                            onClick={() => {
                                console.log('delete clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-3"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-4"
                            onClick={() => {
                                console.log('delete clicked');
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
                            id="example-item-1"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-2"
                            onClick={() => {
                                console.log('delete clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-3"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-4"
                            onClick={() => {
                                console.log('delete clicked');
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
                            id="example-item-1"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-2"
                            onClick={() => {
                                console.log('delete clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-3"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-4"
                            onClick={() => {
                                console.log('delete clicked');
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
                            id="example-item-1"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-2"
                            onClick={() => {
                                console.log('delete clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-3"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-4"
                            onClick={() => {
                                console.log('delete clicked');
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
                            id="example-item-1"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-2"
                            onClick={() => {
                                console.log('delete clicked');
                            }}>
                            Delete
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-3"
                            onClick={() => {
                                console.log('duplicate clicked');
                            }}>
                            Duplicate
                        </OverflowMenuItem>
                        <OverflowMenuItem
                            id="example-item-4"
                            onClick={() => {
                                console.log('delete clicked');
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
                    <OverflowMenuItem id="example-item-1" hasDivider={true}>Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3" hasDivider={true}>Click me</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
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
                    <OverflowMenuItem id="example-item-1">Duplicate</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-2">Move</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-3">Click me</OverflowMenuItem>
                    <OverflowMenuItem id="example-item-4">Delete</OverflowMenuItem>
                </OverflowMenu>
            </div>
        ),
    },
];

export {examples};
