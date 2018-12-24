import React, {Fragment} from 'react';
import {Button} from '@cmds/button';
import {ArrowRightIcon, CloseCircleIcon} from '@cmds/icon';
import {CodeBlockExample} from '../CodeBlock';

const ButtonExamples = () => (
    <Fragment>
        <CodeBlockExample
            codeString={`<Button id="send-campaign">Send campaign</Button>`}
            id="button-default"
            title="Default"
        >
            <Button id="send-campaign">Send campaign</Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="primary"
    id="preview-email"
>
    Preview email
</Button>`}
            id="button-primary"
            title="Primary"
        >
            <Button
                appearance="primary"
                id="preview-email"
            >
                Preview email
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="secondary"
    id="send-test-campaign"
>
    Send a test campaign
</Button>`}
            id="button-secondary"
            title="Secondary"
        >
            <Button
                appearance="secondary"
                id="send-test-campaign"
            >
                Send a test campaign
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="danger"
    id="delete-campaign"
>
    Delete this campaign
</Button>`}
            id="button-warning"
            title="Danger"
        >
            <Button
                appearance="danger"
                id="delete-campaign"
            >
                Delete this campaign
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    href="http://campaignmonitor.com"
    id="duplicate-campaign"
    isDisabled={true}
>
    Duplicate campaign
</Button>`}
            id="button-disabled"
            title="Disabled"
        >
            <Button
                href="http://campaignmonitor.com"
                id="duplicate-campaign"
                isDisabled={true}
            >
                Duplicate campaign
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="primary"
    href="http://campaignmonitor.com"
    id="campaign-monitor"
>
    Campaign Monitor
</Button>`}
            id="button-link"
            title="With link"
        >
            <Button
                appearance="primary"
                href="http://campaignmonitor.com"
                id="campaign-monitor"
            >
                Campaign Monitor
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="primary"
    href="http://campaignmonitor.com"
    id="campaign-monitor-link"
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
                id="campaign-monitor-link"
                target="_blank"
            >
                Campaign Monitor
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="primary"
    id="define-recipients"
>
    Define recipients
    <ArrowRightIcon />
</Button>`}
            id="button-icon"
            title="With icon after text"
        >
            <Button
                appearance="primary"
                id="define-recipients"
            >
                Define recipients
                <ArrowRightIcon />
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    id="save-card"
    isLoading={true}
>
    Save card
</Button>`}
            id="button-loading"
            title="With loading state"
        >
            <Button
                id="save-card"
                isLoading={true}
            >
                Save card
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    id="saving-card"
    isDisabled={true}
    isLoading={true}
>
    Saving card
</Button>`}
            id="button-loading-disabled"
            title="Disabled with loading state"
        >
            <Button
                id="saving-card"
                isDisabled={true}
                isLoading={true}
            >
                Saving card
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="none"
    id="dismiss"
    isIconOnly="true"
>
    <CloseCircleIcon size="64" />
</Button>`}
            id="button-icon-only"
            title="With icon only"
        >
            <Button
                appearance="none"
                id="dismiss"
                isIconOnly="true"
            >
                <CloseCircleIcon size="64" />
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="link"
    id="watch-video"
>
    Watch video
</Button>`}
            id="button-link-button"
            title="Link button"
        >
            <Button
                appearance="link"
                id="watch-video"
            >
                Watch video
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="link-secondary"
    id="skip-step"
>
    Skip this step
</Button>`}
            id="button-link-button-secondary"
            title="Link button secondary"
        >
            <Button
                appearance="link-secondary"
                id="skip-step"
            >
                Skip this step
            </Button>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Button
    appearance="primary"
    id="continue-gallery"
    size="full"
>
    Continue to gallery
</Button>`}
            id="button-full"
            title="Primary button full size"
        >
            <Button
                appearance="primary"
                id="continue-gallery"
                size="full"
            >
                Continue to gallery
            </Button>
        </CodeBlockExample>
    </Fragment>
);

export {ButtonExamples};
