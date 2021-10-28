import React, {useRef, useState} from 'react';
import {Button} from '../src/Button';
import {ExtendedButton} from '../src/ExtendedButton';
import {AddIcon, CloseCircleIcon, HorizontalArrowIcon, ThumbnailIcon, ListIcon} from '@cmds/icon';
import {Route, BrowserRouter, Switch, useParams} from 'react-router-dom';

type State = {
    isLoading: boolean;
};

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
        this.setState((currentState) => {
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
        }}>
        <span role="img" aria-label="so cool">
            😀 😎 👍 💯
        </span>
    </Button>
);

const primary = () => (
    <Button id="primary" appearance="primary">
        Hello Button1
    </Button>
);
const none = () => (
    <Button id="primary" appearance="none">
        Hello Button1 none
    </Button>
);
const secondary = () => (
    <Button id="secondary" appearance="secondary">
        Hello Button1
    </Button>
);
const disabled = () => (
    <Button id="disabled" disabled={true}>
        Hello Button
    </Button>
);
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
            <Button
                id="fullprimaryLoadingDisabled"
                appearance="primary"
                isLoading={isLoading}
                disabled={isLoading}
                onClick={onClick}>
                Save card
            </Button>
        )}
    </StateContainer>
);

const buttonLink = () => (
    <Button id="link" href="http://campaignmonitor.com">
        Hello Button
    </Button>
);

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

const buttonLinkStyle = () => (
    <Button id="linkstyle" appearance="link">
        I look like a link but actually button.
    </Button>
);

const linkStyleInText = () => (
    <p>
        {' '}
        Hi there so{' '}
        <Button id="link" appearance="link">
            I look like a link but actually button.
        </Button>{' '}
        yes?
    </p>
);

const linkSecondary = () => (
    <Button id="link-secondary" appearance="link-secondary">
        I look like a link but actually button.
    </Button>
);

const linkDestructive = () => (
    <Button id="link-destructive" appearance="link-destructive">
        Delete
    </Button>
);

const linkDisabled = () => (
    <Button appearance="link" id="disabledLink" disabled={true}>
        I look like a link but actually button.
    </Button>
);

const buttonCampaignDrafts = () => (
    <div className="cmds-g-layout-grouping">
        <Button appearance="none" id="campaign-thumbnail-view">
            <ThumbnailIcon size="16" />
            Thumbnail
        </Button>
        <Button appearance="none" id="campaign-list-view">
            <ListIcon size="16" />
            List
        </Button>
    </div>
);

const Child = () => {
    // We can use the `useParams` hook here to access
    // the dynamic pieces of the URL.
    const {id} = useParams();

    return (
        <div>
            <h3>ID: {id}</h3>
        </div>
    );
};

const extendedButtonPrimary = () => (
    <BrowserRouter>
        <div className="l-space-children">
            <h1 className="cmds-title">Primary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-linl">
                    External Link
                </ExtendedButton>
                <ExtendedButton componentType="internal-link" href="button-link/button-link" id="internal-link">
                    Internal Link
                </ExtendedButton>
            </div>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    componentType="button"
                    disabled={true}
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    componentType="external-link"
                    disabled={true}
                    href="https://www.google.com"
                    target="_blank"
                    id="external-linl">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    componentType="internal-link"
                    disabled={true}
                    href="button-link/button-link"
                    id="internal-link">
                    Internal Link
                </ExtendedButton>
            </div>
        </div>
        <Switch>
            <Route path="/:id" children={<Child />} />
        </Switch>
    </BrowserRouter>
);

const extendedButtonCss = () => (
    <BrowserRouter>
        <div className="l-space-children">
            <h1 className="cmds-title">Primary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="primary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-primary">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    appearance="primary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-primary">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    appearance="primary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-primary">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Secondary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="secondary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-secondary">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    appearance="secondary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-secondary">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    appearance="secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-secondary">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="link"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-link">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    appearance="link"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-link">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    appearance="link"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link Secondary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="link-secondary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-link-secondary">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    appearance="link-secondary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-link-secondary">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    appearance="link-secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link-secondary">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link Destructive</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="link-destructive"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-destructive">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    appearance="link-destructive"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-destructive">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    appearance="link-destructive"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-destructive">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">None</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="none"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-none">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    appearance="none"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-none">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    appearance="none"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-none">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Outline</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="outline"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-outline">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    appearance="outline"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-lin-outline">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    appearance="outline"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-outline">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Text</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="text"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-text">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    appearance="text"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-text">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    appearance="text"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-text">
                    Internal Link
                </ExtendedButton>
            </div>
        </div>
        <Switch>
            <Route path="/:id" children={<Child />} />
        </Switch>
    </BrowserRouter>
);

const extendedButtonCssSmall = () => (
    <BrowserRouter>
        <div className="l-space-children">
            <h1 className="cmds-title">Primary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    size="small"
                    appearance="primary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-primary">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="primary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-primary">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="primary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-primary">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Secondary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    size="small"
                    appearance="secondary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-secondary">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="secondary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-secondary">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-secondary">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    size="small"
                    appearance="link"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-link">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="link"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-link">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="link"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link Secondary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    size="small"
                    appearance="link-secondary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-link-secondary">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="link-secondary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-link-secondary">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="link-secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link-secondary">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link Destructive</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    size="small"
                    appearance="link-destructive"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-destructive">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="link-destructive"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-destructive">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="link-destructive"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-destructive">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">None</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    size="small"
                    appearance="none"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-none">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="none"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-none">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="none"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-none">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Outline</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    size="small"
                    appearance="outline"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-outline">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="outline"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-lin-outline">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="outline"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-outline">
                    Internal Link
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Text</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    size="small"
                    appearance="text"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-text">
                    Button
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="text"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-text">
                    External Link
                </ExtendedButton>
                <ExtendedButton
                    size="small"
                    appearance="text"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-text">
                    Internal Link
                </ExtendedButton>
            </div>
        </div>
        <Switch>
            <Route path="/:id" children={<Child />} />
        </Switch>
    </BrowserRouter>
);

const extendedButtonIcon = () => (
    <BrowserRouter>
        <div className="l-space-children">
            <h1 className="cmds-title">Primary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    isIconOnly={true}
                    appearance="primary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-primary">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="primary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-primary">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="primary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-primary">
                    <AddIcon size="small" />
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Secondary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    isIconOnly={true}
                    appearance="secondary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-secondary">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="secondary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-secondary">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-secondary">
                    <AddIcon size="small" />
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-link">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-link">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link">
                    <AddIcon size="small" />
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link Secondary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link-secondary"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-link-secondary">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link-secondary"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-link-secondary">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link-secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link-secondary">
                    <AddIcon size="small" />
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link Destructive</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link-destructive"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-destructive">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link-destructive"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-destructive">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="link-destructive"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-destructive">
                    <AddIcon size="small" />
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">None</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    isIconOnly={true}
                    appearance="none"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-none">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="none"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-none">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="none"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-none">
                    <AddIcon size="small" />
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Outline</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    isIconOnly={true}
                    appearance="outline"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-outline">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="outline"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-lin-outline">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="outline"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-outline">
                    <AddIcon size="small" />
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Text</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    isIconOnly={true}
                    appearance="text"
                    componentType="button"
                    onClick={() => {
                        console.log('clicked');
                    }}
                    id="extended-button-text">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="text"
                    componentType="external-link"
                    href="https://www.google.com"
                    target="_blank"
                    id="external-link-text">
                    <AddIcon size="small" />
                </ExtendedButton>
                <ExtendedButton
                    isIconOnly={true}
                    appearance="text"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-text">
                    <AddIcon size="small" />
                </ExtendedButton>
            </div>
        </div>
        <Switch>
            <Route path="/:id" children={<Child />} />
        </Switch>
    </BrowserRouter>
);

const extendedButtonStates = () => (
    <BrowserRouter>
        <div className="l-space-children">
            <h1 className="cmds-title">Primary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="primary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-primary">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    disabled={true}
                    appearance="primary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-primary">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    isLoading={true}
                    appearance="primary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-primary">
                    Internal
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Secondary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-secondary">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    disabled={true}
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-secondary">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    isLoading={true}
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-secondary">
                    Internal
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="link"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    disabled={true}
                    appearance="link"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    isLoading={true}
                    appearance="link"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link">
                    Internal
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link Secondary</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="link-secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link-secondary">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    disabled={true}
                    appearance="link-secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link-secondary">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    isLoading={true}
                    appearance="link-secondary"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-link-secondary">
                    Internal
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Link Destructive</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="link-destructive"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-destructive">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    disabled={true}
                    appearance="link-destructive"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-destructive">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    isLoading={true}
                    appearance="link-destructive"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-destructive">
                    Internal
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">None</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="none"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-none">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    disabled={true}
                    appearance="none"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-none">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    isLoading={true}
                    appearance="none"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-none">
                    Internal
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Outline</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="outline"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-outline">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    disabled={true}
                    appearance="outline"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-outline">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    isLoading={true}
                    appearance="outline"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-outline">
                    Internal
                </ExtendedButton>
            </div>
            <h1 className="cmds-title">Text</h1>
            <div className="cmds-g-layout-grouping">
                <ExtendedButton
                    appearance="text"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-text">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    disabled={true}
                    appearance="text"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-text">
                    Internal
                </ExtendedButton>
                <ExtendedButton
                    isLoading={true}
                    appearance="text"
                    componentType="internal-link"
                    href="button-link/button-link"
                    id="internal-link-text">
                    Internal
                </ExtendedButton>
            </div>
        </div>
        <Switch>
            <Route path="/:id" children={<Child />} />
        </Switch>
    </BrowserRouter>
);

const refTest = () => {
    const focusRef = useRef(null);

    return (
        <div>
            <Button ref={focusRef} id="focus">
                Test button
            </Button>
            <button
                type="button"
                onClick={() => {
                    console.log('focusref: ', focusRef);
                    focusRef.current.focus();
                }}>
                Focus test button
            </button>
        </div>
    );
};

const extendedButtonRef = () => {
    const buttonRef = useRef(null);
    const aRef = useRef(null);
    const linkRef = useRef(null);

    return (
        <BrowserRouter>
            <div className="l-space-children">
                <h1 className="cmds-title">Example of ref</h1>
                <div className="cmds-g-layout-grouping">
                    <ExtendedButton
                        ref={buttonRef}
                        componentType="button"
                        onClick={() => {
                            console.log('clicked');
                        }}
                        id="extended-button">
                        Button
                    </ExtendedButton>
                    <ExtendedButton
                        ref={aRef}
                        componentType="external-link"
                        href="https://www.google.com"
                        target="_blank"
                        id="external-linl">
                        External Link
                    </ExtendedButton>
                    <ExtendedButton
                        ref={linkRef}
                        componentType="internal-link"
                        href="button-link/button-link"
                        id="internal-link">
                        Internal Link
                    </ExtendedButton>
                </div>
                <div className="cmds-g-layout-grouping">
                    <button
                        className="c-focus-button"
                        type="button"
                        onClick={() => {
                            console.log('focusref: ', buttonRef);
                            buttonRef.current.focus();
                        }}>
                        Focus test Button
                    </button>
                    <button
                        className="c-focus-button"
                        type="button"
                        onClick={() => {
                            console.log('focusref: ', aRef);
                            aRef.current.focus();
                        }}>
                        Focus test External Link
                    </button>
                    <button
                        className="c-focus-button"
                        type="button"
                        onClick={() => {
                            console.log('focusref: ', linkRef);
                            linkRef.current.focus();
                        }}>
                        Focus test Internal Link
                    </button>
                </div>
            </div>
            <Switch>
                <Route path="/:id" children={<Child />} />
            </Switch>
        </BrowserRouter>
    );
};

export const staticExamples = [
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
    {name: 'Extended Button Primary', category: 'Extended Button', component: extendedButtonPrimary},
    {name: 'Extended Button Appearance', category: 'Extended Button', component: extendedButtonCss},
    {name: 'Extended Button Small', category: 'Extended Button', component: extendedButtonCssSmall},
    {name: 'Extended Button Icon', category: 'Extended Button', component: extendedButtonIcon},
    {name: 'Extended Button Ref', category: 'Extended Button', component: extendedButtonRef},
    {name: 'Extended Button States', category: 'Extended Button', component: extendedButtonStates},
];
