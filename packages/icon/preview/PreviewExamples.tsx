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
    InfoIconSimple,
    CautionIconSimple,
    TickIconSimple,
} from '../src';

import {Button} from '@cmds/button';

const sizeStyle = {marginBottom: '8px', textAlign: 'center'};
const colorStyle = {color: 'red'};
const iconContainerStyle = {display: 'flex', justifyContent: 'space-between', maxWidth: '450px'};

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

class IconContainer extends React.PureComponent<Props, State> {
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
        name: 'Info Icon simple',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <InfoIconSimple size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <InfoIconSimple size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <InfoIconSimple size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>28</div>
                    <div>
                        <InfoIconSimple size="28" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <InfoIconSimple size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <InfoIconSimple size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Caution Icon simple',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <CautionIconSimple size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CautionIconSimple size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CautionIconSimple size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>28</div>
                    <div>
                        <CautionIconSimple size="28" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CautionIconSimple size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CautionIconSimple size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Tick Icon simple',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <TickIconSimple size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <TickIconSimple size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <TickIconSimple size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>28</div>
                    <div>
                        <TickIconSimple size="28" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <TickIconSimple size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <TickIconSimple size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Tick Icon',
        component: () => <TickIcon isActive={true} size="medium" />,
    },
    {
        name: 'Tick Icon interactive',
        component: () => (
            <IconContainer>
                {({isActive, toggleActive}) => (
                    <div style={iconContainerStyle}>
                        <div>
                            <div style={sizeStyle}>32</div>
                            <div style={{color: '#70a438'}}>
                                <TickIcon isActive={isActive} size="medium" />
                                <div>
                                    <Button onClick={toggleActive}>Activate</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </IconContainer>
        ),
    },
    {
        name: 'Search icon',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <SearchIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <SearchIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <SearchIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <SearchIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <SearchIcon size="x-large" />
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
                        <ResetIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ResetIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ResetIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ResetIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ResetIcon size="x-large" />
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
                        <RemoveIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <RemoveIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <RemoveIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <RemoveIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <RemoveIcon size="x-large" />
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
                        <InfoIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <InfoIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <InfoIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <InfoIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <InfoIcon size="x-large" />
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
                        <AddIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <AddIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <AddIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <AddIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <AddIcon size="x-large" />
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
                        <CautionIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CautionIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CautionIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CautionIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CautionIcon size="x-large" />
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
                        <DownloadIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <DownloadIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <DownloadIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <DownloadIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <DownloadIcon size="x-large" />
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
                        <ArrowDownIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ArrowDownIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ArrowDownIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ArrowDownIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ArrowDownIcon size="x-large" />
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
                        <CloseCircleIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CloseCircleIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CloseCircleIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CloseCircleIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CloseCircleIcon size="x-large" />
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
                        <ArrowRightIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ArrowRightIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ArrowRightIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ArrowRightIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ArrowRightIcon size="x-large" />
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
                        <CloseIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CloseIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CloseIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CloseIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CloseIcon size="x-large" />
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
                        <CaretIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CaretIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CaretIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CaretIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CaretIcon size="x-large" />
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
                        <OverflowIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <OverflowIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <OverflowIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <OverflowIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <OverflowIcon size="x-large" />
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
                        <StarIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <StarIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <StarIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <StarIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <StarIcon size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Star icon filled',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <StarIcon isActive={true} size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <StarIcon isActive={true} size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <StarIcon isActive={true} size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <StarIcon isActive={true} size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <StarIcon isActive={true} size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Star Icon interactive',
        component: () => (
            <IconContainer>
                {({isActive, toggleActive}) => (
                    <div style={iconContainerStyle}>
                        <div>
                            <StarIcon isActive={isActive} size="medium" />
                            <div style={{marginTop: '2rem'}}>
                                <Button onClick={toggleActive}>{!isActive ? 'Activate' : 'Deactivate'}</Button>
                            </div>
                        </div>
                    </div>
                )}
            </IconContainer>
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
                        <ListIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ListIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ListIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ListIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ListIcon size="x-large" />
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
                        <ThumbnailIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ThumbnailIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ThumbnailIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ThumbnailIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ThumbnailIcon size="x-large" />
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
                        <CheckIcon size="small" />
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
                            <HorizontalArrowIcon size="tiny" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>16</div>
                        <div>
                            <HorizontalArrowIcon size="small" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>24</div>
                        <div>
                            <HorizontalArrowIcon size="base" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>32</div>
                        <div>
                            <HorizontalArrowIcon size="medium" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>64</div>
                        <div>
                            <HorizontalArrowIcon size="x-large" />
                        </div>
                    </div>
                </div>
                <h3>direction right</h3>
                <div style={iconContainerStyle}>
                    <div>
                        <div style={sizeStyle}>8</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="tiny" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>16</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="small" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>24</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="base" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>32</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="medium" />
                        </div>
                    </div>
                    <div>
                        <div style={sizeStyle}>64</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="x-large" />
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
];

export {examples};
