import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';
import '@cm-utils/polyfills';
import '../../../storybook/common.scss';
import './stories.scss';
import { Button } from '../src/Button';
import { AddIcon, CloseCircleIcon } from '@cmds/icon';

storiesOf('Button', module)
    .add('with text', () => <Button onClick={action('clicked')}>Hello Button</Button>)
    .add('with some emoji', () => (
        <Button onClick={action('clicked')}>
            <span role="img"
aria-label="so cool">
                😀 😎 👍 💯
            </span>
        </Button>
    ));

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

storiesOf('Button', module)
    .add('Default', () => <Button>Hello Button</Button>)
    .add('With some emoji', () => <Button>😀 😎 👍 💯</Button>)
    .add('Primary', () => <Button appearance="primary">Hello Button1</Button>)
    .add('Secondary', () => <Button appearance="secondary">Hello Button</Button>)
    .add('Danger', () => <Button appearance="danger">Hello Button</Button>)
    .add('None', () => <Button appearance="none">Good for icon only button</Button>)
    .add('disabled', () => <Button isDisabled={true}>Hello Button</Button>)
    .add('Primary button with loading state', () => (
        <Button appearance="primary"
isLoading={true}>
            Hello Button
        </Button>
    ))
    .add('Secondary button with loading state', () => (
        <Button appearance="secondary"
isLoading={true}>
            Hello Button
        </Button>
    ))
    .add('Disabled button with loading state', () => (
        <Button isDisabled={true}
isLoading={true}>
            Hello Button
        </Button>
    ))
    .add('Full size', () => (
        <Button appearance="primary"
size="full">
            Hello Button
        </Button>
    ))
    .add('Full size loading', () => (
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
    ))
    .add('Button link', () => <Button href="http://campaignmonitor.com">Hello Button</Button>)
    .add('Button link (_blank)', () => (
        <Button appearance="secondary"
href="http://campaignmonitor.com"
target="_blank">
            Hello Button.
        </Button>
    ))
    .add('Button Link disabled', () => (
        <Button href="http://campaignmonitor.com"
isDisabled={true}>
            Hello Button
        </Button>
    ))
    .add('Button additional classes', () => (
        <Button appearance="danger"
className="qa-button-hook myclass">
            Hello Button
        </Button>
    ))
    .add('Button with icon (left)', () => (
        <Button>
            <AddIcon size="16" />
            Hello Button
        </Button>
    ))
    .add('Button with icon (right)', () => (
        <Button>
            Hello Button
            <AddIcon size="16" />
        </Button>
    ))
    .add('Button with icon only', () => (
        <Button appearance="none"
iconTitle="Add icon"
isIconOnly={true}>
            <CloseCircleIcon size="32" />
        </Button>
    ))
    .add('Button with link style', () => <Button appearance="link">I look like a link but actually button.</Button>)
    .add('Button with link style and text', () => (
        <p>
            {' '}
            Hi there so <Button appearance="link">I look like a link but actually button.</Button> yes?
        </p>
    ))
    .add('Button with secondary link style', () => <Button appearance="link-secondary">I look like a link but actually button.</Button>)
    .add('Button with link style but disabled', () => (
        <Button appearance="link"
isDisabled="true">
            I look like a link but actually button.
        </Button>
    ));
