import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import '@cm-utils/polyfills';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Button } from '../src/Button';
import { AddIcon, CloseCircleIcon } from '@cmds/icon';

class StateContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isLoading: false
        };
    }

    onClick = () => {
        this.setState(currentState => {
            const { isLoading } = currentState;

            return {
                isLoading: !isLoading
            };
        });
    };

    render() {
        const { children: render } = this.props;
        const { isLoading } = this.state;

        return render({
            isLoading,
            onClick: this.onClick
        });
    }
}

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const defaultButton = () => <Button>Hello Button</Button>;

const withEmoji = () => (
    <Button
        onClick={() => {
            console.log('clicked');
        }}>
        <span role="img"
aria-label="so cool">
            😀 😎 👍 💯
        </span>
    </Button>
);

const primary = () => <Button appearance="primary">Hello Button1</Button>;
const secondary = () => <Button appearance="secondary">Hello Button1</Button>;
const danger = () => <Button appearance="danger">Hello Button</Button>;
const none = () => <Button appearance="none">Good for icon only button</Button>;
const disabled = () => <Button isDisabled={true}>Hello Button</Button>;
const isLoading = () => (
    <Button appearance="primary"
isLoading={true}>
        Hello Button
    </Button>
);

const isLoadingSecondary = () => (
    <Button appearance="secondary"
isLoading={true}>
        Hello Button
    </Button>
);

const isDisabledLoading = () => (
    <Button isDisabled={true}
isLoading={true}>
        Hello Button
    </Button>
);

const fullSize = () => (
    <Button appearance="primary"
size="full">
        Hello Button
    </Button>
);

const fullSizeLoading = () => (
    <StateContainer>
        {({ isLoading, onClick }) => (
            <Button appearance="primary"
size="full"
isLoading={isLoading}
onClick={onClick}>
                Save card
            </Button>
        )}
    </StateContainer>
);

const buttonLink = () => <Button href="http://campaignmonitor.com">Hello Button</Button>;

const buttonLinkBlank = () => (
    <Button appearance="secondary"
href="http://campaignmonitor.com"
target="_blank">
        Hello Button.
    </Button>
);

const buttonIconRight = () => (
    <Button>
        Hello Button
        <AddIcon size="16" />
    </Button>
);

const buttonIconLeft = () => (
    <Button>
        <AddIcon size="16" />
        Hello Button
    </Button>
);

const iconOnly = () => (
    <Button appearance="none"
iconTitle="Add icon"
isIconOnly={true}>
        <CloseCircleIcon size="32" />
    </Button>
);

const buttonLinkStyle = () => <Button appearance="link">I look like a link but actually button.</Button>;

const linkStyleInText = () => (
    <p>
        {' '}
        Hi there so <Button appearance="link">I look like a link but actually button.</Button> yes?
    </p>
);

const linkSecondary = () => <Button appearance="link-secondary">I look like a link but actually button.</Button>;

const linkDisabled = () => (
    <Button appearance="link"
isDisabled="true">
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
        component: none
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

export { Preview };
