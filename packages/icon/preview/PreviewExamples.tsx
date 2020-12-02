import React, {Component} from 'react';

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
} from '../src';

import {componentIconExamples} from './ComponentIconExamples';
import {campaignActionsIconExamples} from './CampaignActionsIconExamples';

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



const controls = [
    {
        name: 'Icon',
        id: 'icon',
        type: 'select',
        values: [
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
];


const controlSetup = {
    controls,
    defaultState: {
        size: 'x-large',
        icon: 'InfoIcon',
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
    };

    const Tag = IconByType[exampleState.icon];

    const specialProps =
        exampleState.icon === 'TickIcon'
            ? {
                  isActive: true,
              }
            : {};

    return (<Tag size={exampleState.size} {...specialProps} />)
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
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
        category: 'General',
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <SearchIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <ResetIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <RemoveIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <AddIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <CautionIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <DownloadIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <ArrowDownIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <CloseCircleIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <ArrowRightIcon size="20" />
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
                    <div style={sizeStyle}>20</div>
                    <div>
                        <CaretIcon size="20" />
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
                        <div style={sizeStyle}>20</div>
                        <div>
                            <HorizontalArrowIcon size="20" />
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
                        <div style={sizeStyle}>20</div>
                        <div>
                            <HorizontalArrowIcon direction="right" size="20" />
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
    {
        name: 'Back icon',
        category: 'General',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <BackIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <BackIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>20</div>
                    <div>
                        <BackIcon size="20" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <BackIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <BackIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <BackIcon size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Open dropdown icon',
        category: 'General',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <OpenDropdownIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <OpenDropdownIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>20</div>
                    <div>
                        <OpenDropdownIcon size="20" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <OpenDropdownIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <OpenDropdownIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <OpenDropdownIcon size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Close dropdown icon',
        category: 'General',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <CloseDropdownIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CloseDropdownIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>20</div>
                    <div>
                        <CloseDropdownIcon size="20" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CloseDropdownIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CloseDropdownIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CloseDropdownIcon size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'External link icon',
        category: 'General',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <ExternalLinkIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <ExternalLinkIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>20</div>
                    <div>
                        <ExternalLinkIcon size="20" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <ExternalLinkIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <ExternalLinkIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <ExternalLinkIcon size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'User check icon',
        category: 'General',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <UserCheckIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <UserCheckIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>20</div>
                    <div>
                        <UserCheckIcon size="20" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <UserCheckIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <UserCheckIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <UserCheckIcon size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'User cross icon',
        category: 'General',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <UserCrossIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <UserCrossIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>20</div>
                    <div>
                        <UserCrossIcon size="20" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <UserCrossIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <UserCrossIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <UserCrossIcon size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: 'Calendar Icon',
        category: 'General',
        component: () => (
            <div style={iconContainerStyle}>
                <div>
                    <div style={sizeStyle}>8</div>
                    <div>
                        <CalendarIcon size="tiny" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>16</div>
                    <div>
                        <CalendarIcon size="small" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>20</div>
                    <div>
                        <CalendarIcon size="20" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>24</div>
                    <div>
                        <CalendarIcon size="base" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>32</div>
                    <div>
                        <CalendarIcon size="medium" />
                    </div>
                </div>
                <div>
                    <div style={sizeStyle}>64</div>
                    <div>
                        <CalendarIcon size="x-large" />
                    </div>
                </div>
            </div>
        ),
    },
    ...componentIconExamples,
    ...campaignActionsIconExamples,
];

export {examples};
