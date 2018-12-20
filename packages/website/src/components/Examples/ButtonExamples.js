import React, {Fragment} from 'react';
import {Button} from '@cmds/button';
import {ArrowRightIcon, CloseCircleIcon} from '@cmds/icon';
import {CodeBlockExample} from '../CodeBlock';

const ButtonExamples = () => (
    <Fragment>
        <CodeBlockExample
            codeString={`<Button>Hello Button</Button>`}
            id="button-default"
            title="Default"
        >
            <Button>Hello Button</Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button appearance="primary">Primary Button</Button>`}
            id="button-primary"
            title="Primary"
        >
            <Button appearance="primary">Primary Button</Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button appearance="secondary">This is another button</Button>`}
            id="button-secondary"
            title="Secondary"
        >
            <Button appearance="secondary">This is another button</Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button appearance="danger">Adequate warning</Button>`}
            id="button-warning"
            title="Danger"
        >
            <Button appearance="danger">Adequate warning</Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    href="http://campaignmonitor.com"
    isDisabled={true}
>
    Disabled button
</Button>`}
            id="button-disabled"
            title="Disabled"
        >
            <Button href="http://campaignmonitor.com"
                isDisabled={true}
            >
                Disabled button
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="primary"
    href="http://campaignmonitor.com"
>
    Campaign Monitor
</Button>`}
            id="button-link"
            title="With link"
        >
            <Button appearance="primary"
                href="http://campaignmonitor.com"
            >
                Campaign Monitor
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="primary"
    href="http://campaignmonitor.com"
    target="_blank"
>
    Campaign Monitor
</Button>`}
            id="button-link-target"
            title="With link target"
        >
            <Button
                appearance="primary"
                href="http://campaignmonitor.com"
                target="_blank"
            >
                Campaign Monitor
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button appearance="primary">
    Hello Button
    <ArrowRightIcon />
</Button>`}
            id="button-icon"
            title="With icon after text"
        >
            <Button appearance="primary">
                Hello Button
                <ArrowRightIcon />
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button isLoading={true}>
    Save card
</Button>`}
            id="button-loading"
            title="With loading state"
        >
            <Button isLoading={true}>
                Save card
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    isDisabled={true}
    isLoading={true}
>
    Save card
</Button>`}
            id="button-loading-disabled"
            title="Disabled with loading state"
        >
            <Button
                isDisabled={true}
                isLoading={true}
            >
                Save card
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="none"
    isIconOnly="true"
>
    <CloseCircleIcon size="64" />
</Button>`}
            id="button-icon-only"
            title="With icon only"
        >
            <Button appearance="none" isIconOnly="true">
                <CloseCircleIcon size="64" />
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button appearance="link">Hello Button</Button>`}
            id="button-link-button"
            title="Link button"
        >
            <Button appearance="link">Hello Button</Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button appearance="link-secondary">Hello Button</Button>`}
            id="button-link-button-secondary"
            title="Link button secondary"
        >
            <Button appearance="link-secondary">Hello Button</Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="primary"
    size="full">
    Primary button full size
</Button>`}
            id="button-full"
            title="Primary button full size"
        >
            <Button appearance="primary"
                size="full">
                Primary button full size
            </Button>
        </CodeBlockExample>
    </Fragment>
);

export {ButtonExamples};
