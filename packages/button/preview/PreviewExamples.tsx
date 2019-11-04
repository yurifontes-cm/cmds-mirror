import React, {Component} from 'react';
import {Button} from '../src/Button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';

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
            isLoading: false
        };
    }

    onClick = () => {
        this.setState(currentState => {
            const {isLoading} = currentState;

            return {
                isLoading: !isLoading
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {isLoading} = this.state;

        return render({
            isLoading,
            onClick: this.onClick
        });
    }
}

const defaultButton = () => <Button id="hello">Hello Button</Button>;

const withEmoji = () => (
    <Button id="withemoji"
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
const disabled = () => <Button id="disabled" isDisabled={true}>Hello Button</Button>;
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

const isDisabledLoading = () => (
    <Button id="disabledLoading" isDisabled={true} isLoading={true}>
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
            <Button id="fullprimaryLoadingDisabled" appearance="primary" isLoading={isLoading} isDisabled={isLoading} onClick={onClick}>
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

const linkDisabled = () => (
    <Button appearance="link" id="disabledLink" isDisabled={true}>
        I look like a link but actually button.
    </Button>
);

const examples = [
    {
        name: 'Default',
        component: defaultButton
    },
    {
        name: 'With emoji',
        component: withEmoji
    },
    {
        name: 'Primary',
        component: primary
    },
    {
        name: 'Secondary',
        component: secondary
    },
    {
        name: 'Danger',
        component: danger
    },
    {
        name: 'None',
        component: none,
    },
    {
        name: 'Disabled',
        component: disabled
    },
    {
        name: 'Loading',
        component: isLoading
    },
    {
        name: 'Loading secondary',
        component: isLoadingSecondary
    },
    {
        name: 'Disabled loading',
        component: isDisabledLoading
    },
    {
        name: 'Full size',
        component: fullSize
    },
    {
        name: 'Full size loading',
        component: fullSizeLoading
    },
    {
        name: 'Full size loading to disabled button on click',
        component: fullSizeLoadingDisabled
    },
    {
        name: 'Button icon right',
        component: buttonIconRight
    },
    {
        name: 'Button icon left',
        component: buttonIconLeft
    },
    {
        name: 'Button Link',
        component: buttonLink
    },
    {
        name: 'Button Link _blank',
        component: buttonLinkBlank
    },
    {
        name: 'Button Icon only',
        component: iconOnly
    },
    {
        name: 'Button link style',
        component: buttonLinkStyle
    },
    {
        name: 'Link style in text',
        component: linkStyleInText
    },
    {
        name: 'Link secondary',
        component: linkSecondary
    },
    {
        name: 'Link disabled',
        component: linkDisabled
    }
];

export {examples};
