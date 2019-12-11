import React, {Component} from 'react';

import {
    AddIcon,
    ArrowRightIcon,
    ArrowDownIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    HorizontalArrowIcon,
    InfoIcon,
    ListIcon,
    OverflowIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StepsIcon,
    TickIcon,
    ThumbnailIcon,
} from '../src';

import {Button} from '@cmds/button';

const sizeStyle = {marginBottom: '8px', textAlign: 'center'};
const colorStyle = {color: 'red'};
const iconContainerStyle = {display: 'flex', justifyContent: 'space-between', maxWidth: '300px'};

type RenderProps = {
    isActive: boolean;
    toggleActive: () => void;
};

type State = {
    isActive: boolean;
};
interface Props {
    children: (args: RenderProps) => JSX.Element;
}

class TickContainer extends React.PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: false,
        };
    }

    toggleActive = () => {
        this.setState((state) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;

        return render({
            isActive: this.state.isActive,
            toggleActive: this.toggleActive,
        });
    }
}

const examples = [
    {
        name: 'Tick Icon',
        component: () => <TickIcon isActive={true} size="32" />,
    },
    {
        name: 'Tick Icon interactive',
        component: () => (
            <TickContainer>
                {({isActive, toggleActive}) => (
                    <div style={iconContainerStyle}>
                        <div>
                            <div style={sizeStyle}>32</div>
                            <div style={{color: '#70a438'}}>
                                <TickIcon isActive={isActive} size="32" />
                                <div>
                                    <Button onClick={toggleActive}>Activate</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </TickContainer>
        ),
    },
    {
        name: 'Search icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <SearchIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <SearchIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <SearchIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <SearchIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <SearchIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Reset icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <ResetIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ResetIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ResetIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ResetIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ResetIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Remove Icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <RemoveIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <RemoveIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <RemoveIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <RemoveIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <RemoveIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Info Icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <InfoIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <InfoIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <InfoIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <InfoIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <InfoIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Add Icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <AddIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <AddIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <AddIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <AddIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <AddIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Caution Icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <CautionIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CautionIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CautionIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CautionIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CautionIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Download Icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <DownloadIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <DownloadIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <DownloadIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <DownloadIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <DownloadIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Arrow Down Icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <ArrowDownIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ArrowDownIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ArrowDownIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ArrowDownIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ArrowDownIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Close circle icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <CloseCircleIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CloseCircleIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CloseCircleIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CloseCircleIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CloseCircleIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Arrow right icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <ArrowRightIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ArrowRightIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ArrowRightIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ArrowRightIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ArrowRightIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Close icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <CloseIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CloseIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CloseIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CloseIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CloseIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Caret icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <CaretIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CaretIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CaretIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CaretIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CaretIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Overflow icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <OverflowIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <OverflowIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <OverflowIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <OverflowIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <OverflowIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Star icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <StarIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <StarIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <StarIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <StarIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <StarIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Steps icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>28 - default (inactive)</div>
                    <div>
                        <StepsIcon step={1} />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>28 (active)</div>
                    <div>
                        <StepsIcon step={2} isActive={true} />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'List icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <ListIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ListIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ListIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ListIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ListIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Thumbnail icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <ThumbnailIcon size="8" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ThumbnailIcon size="16" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ThumbnailIcon size="24" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ThumbnailIcon size="32" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ThumbnailIcon size="64" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Check Icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div style={colorStyle}>
                        <CheckIcon size="16" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Horizontal Arrow icon',
        component: () => (
            <div>
                <h3>direction left (default)</h3>
                <div style={iconContainerStyle}>
                    <div>
                        <div style={sizeStyle}>8</div>
                        <div>
                            <HorizontalArrowIcon size="8" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>16</div>
                        <div>
                            <HorizontalArrowIcon size="16" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>24</div>
                        <div>
                            <HorizontalArrowIcon size="24" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>32</div>
                        <div>
                            <HorizontalArrowIcon size="32" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>64</div>
                        <div>
                            <HorizontalArrowIcon size="64" />
                        </div>
                    </div>
                </div>
                <h3>direction right</h3>
                <div style={iconContainerStyle}>
                    <div>
                        <div style={sizeStyle}>8</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="8" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>16</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="16" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>24</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="24" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>32</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="32" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>64</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="64" />
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
];

export {examples};
