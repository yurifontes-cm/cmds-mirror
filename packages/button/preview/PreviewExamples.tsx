import React, {useRef, useState} from 'react';
import {Button} from '../src/Button';
import {AddIcon, CloseCircleIcon, HorizontalArrowIcon, ThumbnailIcon, ListIcon} from '@cmds/icon';

type State = {
    isLoading: boolean;
}

interface Props {
    children: RenderCallback;
}

type RenderProps = {
    isLoading: boolean;
    onClick: () => void;
};

type RenderCallback = (args: RenderProps) => JSX.Element;

class StateContainer extends React.PureComponent<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            isLoading: false,
        };
    }

    onClick = () => {
        this.setState(currentState => {
            const {isLoading} = currentState;

            return {
                isLoading: !isLoading,
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {isLoading} = this.state;

        return render({
            isLoading,
            onClick: this.onClick,
        });
    }
}

const defaultButton = () => <Button id="hello">Hello Button</Button>;

const withEmoji = () => (
    <Button
        id="withemoji"
        onClick={() => {
            console.log('clicked');
        }}
    >
        <span role="img" aria-label="so cool">
            😀 😎 👍 💯
        </span>
    </Button>
);

const primary = () => <Button id="primary" appearance="primary">Hello Button1</Button>;
const none = () => (
    <Button id="primary" appearance="none">
        Hello Button1 none
    </Button>
);
const secondary = () => <Button id="secondary" appearance="secondary">Hello Button1</Button>;
const danger = () => <Button id="danger" appearance="danger">Hello Button</Button>;
const disabled = () => <Button id="disabled" disabled={true}>Hello Button</Button>;
const isLoading = () => (
    <Button id="isLoading" appearance="primary" isLoading={true}>
        Hello Button
    </Button>
);

const isLoadingSecondary = () => (
    <Button id="secondaryLoading" appearance="secondary" isLoading={true}>
        Hello Button
    </Button>
);

const fullSize = () => (
    <Button id="fullprimary" appearance="primary" size="full">
        Hello Button
    </Button>
);

const fullSizeLoading = () => (
    <StateContainer>
        {({isLoading, onClick}) => (
            <Button id="fullprimaryLoading" appearance="primary" size="full" isLoading={isLoading} onClick={onClick}>
                Save card
            </Button>
        )}
    </StateContainer>
);

const fullSizeLoadingDisabled = () => (
    <StateContainer>
        {({isLoading, onClick}) => (
            <Button id="fullprimaryLoadingDisabled" appearance="primary" isLoading={isLoading} disabled={isLoading} onClick={onClick}>
                Save card
            </Button>
        )}
    </StateContainer>
);

const buttonLink = () => <Button id="link" href="http://campaignmonitor.com">Hello Button</Button>;

const buttonLinkBlank = () => (
    <Button id="secondarylinkbutton" appearance="secondary" href="http://campaignmonitor.com" target="_blank">
        Hello Button.
    </Button>
);

const buttonIconRight = () => (
    <Button id="iconright">
        Hello Button
        <AddIcon size="16" />
    </Button>
);

const buttonIconLeft = () => (
    <Button id="iconleft">
        <AddIcon size="16" />
        Hello Button
    </Button>
);

const buttonIconLinkSecondary = () => (
    <React.Fragment>
        <div style={{marginBottom: '2rem'}}>
            <Button id="iconleft" appearance="link-secondary">
                <HorizontalArrowIcon size="16" />
                Nevermind
            </Button>
        </div>
        <div style={{marginBottom: '2rem'}}>
            <Button id="iconleft" appearance="link-secondary">
                <AddIcon size="16" />
                Bleach
            </Button>
        </div>
        <div>
            <Button id="iconleft" appearance="link-secondary">
                In Utero
                <HorizontalArrowIcon direction="right" size="16" />
            </Button>
        </div>
    </React.Fragment>
);

const iconOnly = () => (
    <Button id="noneaddicon" iconTitle="Add icon" isIconOnly={true}>
        <CloseCircleIcon size="32" />
    </Button>
);

const buttonLinkStyle = () => <Button id="linkstyle" appearance="link">I look like a link but actually button.</Button>;

const linkStyleInText = () => (
    <p>
        {' '}
        Hi there so <Button id="link" appearance="link">I look like a link but actually button.</Button> yes?
    </p>
);

const linkSecondary = () => <Button id="link-secondary" appearance="link-secondary">I look like a link but actually button.</Button>;

const linkDestructive = () => <Button id="link-destructive" appearance="link-destructive">Delete</Button>;


const linkDisabled = () => (
    <Button appearance="link" id="disabledLink" disabled={true}>
        I look like a link but actually button.
    </Button>
);

const buttonCampaignDrafts = () => (
    <div className="cmds-g-layout-grouping">
        <Button
            appearance="none"
            id="campaign-thumbnail-view"
        >
            <ThumbnailIcon size="16" />
            Thumbnail
        </Button>
        <Button
            appearance="none"
            id="campaign-list-view"
        >
            <ListIcon size="16" />
            List
        </Button>
    </div>
);

const refTest = () => {
    const focusRef = useRef(null);

    return (
        <div>
            <Button ref={focusRef} id="focus">
                Test button
            </Button>
            <button
                type="button" onClick={() => {
                console.log('focusref: ', focusRef);
                focusRef.current.focus();
            }}>Focus test button</button>
        </div>
    );
};

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Primary (default)',
                id: 'primary',
                default: true,
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            {
                name: 'Secondary',
                id: 'secondary',
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            // {
            //     name: 'Danger',
            //     id: 'danger',
            //     disableRule: (exampleState: any) => {
            //         return exampleState.isIconOnly === true;
            //     },
            // },
            {
                name: 'Link',
                id: 'link',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Link secondary',
                id: 'link-secondary',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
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
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Large (default)',
                id: 'large',
                default: true,
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            {
                name: 'Full',
                id: 'full',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.isLoading === true ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Loading',
                id: 'isLoading',
                enableRule: (event: any, exampleState: any) => {
                    return {disabled: true};
                },
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.size === 'small' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Has Icon with text',
                id: 'hasIcon',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.size !== 'large' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Icon button',
                id: 'isIconOnly',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.hasIcon === true ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.disabled === true ||
                        exampleState.isLoading === true
                    );
                },
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'primary',
        size: 'large',
    },
    
}

const interactiveExample = ({controlState}) => {

    const buttonText = (appearance: string) => {
        let buttonText = '';
        switch (appearance) {
            case 'primary':
                buttonText = 'Send a test campaign';
                break;
            case 'secondary':
                buttonText = 'Add new field';
                break;
            case 'danger':
                buttonText = 'Delete this campaign';
                break;
            default:
                buttonText = 'Send a test campaign';
        }

        return buttonText;
    };

    return (<Button
            {...{
                appearance: controlState.appearance,
                size: controlState.size,
                disabled: controlState.disabled,
                isLoading: controlState.isLoading,
                isIconOnly: controlState.isIconOnly,
            }}
            id="wat">
            {controlState.isIconOnly && <CloseCircleIcon size="32" />}
            {controlState.hasIcon && <AddIcon size="16" />}
            {controlState.hasIcon && 'Manage tags'}
            {!controlState.isIconOnly &&
                !controlState.hasIcon &&
                buttonText(controlState.appearance)}
        </Button>);
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: interactiveExample,
        controlSetup,
        description: <p>Hey hows it going</p>,
        codeSample: ({controlState}) => `wat`,

    },
    {
        name: 'Default',
        component: defaultButton,
        category: 'static',
    },
    {
        name: 'With emoji',
        component: withEmoji,
        category: 'static',
    },
    {
        name: 'Primary',
        component: primary,
        category: 'static',
    },
    {
        name: 'Secondary',
        component: secondary,
        category: 'static',
    },
    {
        name: 'Danger',
        component: danger,
        category: 'static',
    },
    {
        name: 'None',
        component: none,
        category: 'static',
    },
    {
        name: 'Disabled',
        component: disabled,
        category: 'static',
    },
    {
        name: 'Loading',
        category: 'Loading',
        component: isLoading,
        
    },
    {
        name: 'Loading secondary',
        category: 'Loading',
        component: isLoadingSecondary,
    },
    {
        name: 'Full size',
        component: fullSize,
        category: 'static',
    },
    {
        name: 'Full size loading',
        category: 'Loading',
        component: fullSizeLoading,
    },
    {
        name: 'Full size loading to disabled button on click',
        category: 'Loading',
        component: fullSizeLoadingDisabled,
    },
    {
        name: 'Button icon right',
        category: 'Icon variants',
        component: buttonIconRight,
    },
    {
        name: 'Button icon link secondary',
        category: 'Icon variants',
        component: buttonIconLinkSecondary,
    },
    {
        name: 'Button icon left',
        category: 'Icon variants',
        component: buttonIconLeft,
    },
    {
        name: 'Button Link',
        category: 'Button link',
        component: buttonLink,
    },
    {
        name: 'Button Link _blank',
        category: 'Button link',
        component: buttonLinkBlank,
    },
    {
        name: 'Button Icon only',
        category: 'Icon variants',
        component: iconOnly,
    },
    {
        name: 'Button link style',
        category: 'Button link',
        component: buttonLinkStyle,
    },
    {
        name: 'Link style in text',
        category: 'Button link',
        component: linkStyleInText,
    },
    {
        name: 'Link secondary',
        category: 'Button link',
        component: linkSecondary,
    },
    {
        name: 'Link destructive',
        category: 'Button link',
        component: linkDestructive,
    },
    {
        name: 'Link disabled',
        category: 'Button link',
        component: linkDisabled,
    },
    {
        name: 'Campaign drafts switcher',
        category: 'Switcher',
        component: buttonCampaignDrafts,
    },
    {
        name: 'Ref focus test',
        category: 'Refs',
        component: refTest,
    },
];

export {examples};
