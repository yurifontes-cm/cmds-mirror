import React, {useState} from 'react';

import classNames from 'classnames';

import {Button} from '@cmds/button';

import {CreateDialog} from '../src';
import {CreateDialogPanel} from '../src/CreateDialogPanelType';
import {NewCampaignIllustration, NewJourneyIllustration, NewSubscriberListIllustration} from './Illustration';

const controls = [
    {
        name: 'Panels',
        id: 'panels',
        type: 'union',
        values: [
            {
                name: 'Two',
                id: 'two-panels',
            },
            {
                name: 'Three',
                id: 'three-panels',
                default: true,
            },
            {
                name: 'Four',
                id: 'four-panels',
            },
            {
                name: 'Five',
                id: 'five-panels',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Tooltip first item',
                id: 'hasTooltip',
            },
            {
                name: 'Disabled first item',
                id: 'hasDisabled',
            },
            {
                name: 'Lozenge text',
                id: 'hasLozengeText',
            },
            {
                name: 'Has close button',
                id: 'hasCloseButton',
            },
            {
                name: 'Dismissible outside',
                id: 'isDismissibleOutside',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

/**
 * Number of panels
 * Tooltips
 * Disabled
 */

const controlSetup = {
    controls,
    defaultState: {
        panels: 'three-panels',
        hasTooltip: false,
        hasDisabled: false,
        hasLozengeText: false,
        hasCloseButton: true,
        isDismissibleOutside: true,
        theme: 'theme-none',
    },
};

const InteractiveCreateDialogExample = ({controlState: exampleState}: {controlState: typeof controlSetup.defaultState}) => {
    const [isDialogActive, setDialogActive] = useState(false);

    const {panels} = exampleState;

    const panelsToNumber: Record<string, number> = {
        'two-panels': 2,
        'three-panels': 3,
        'four-panels': 4,
        'five-panels': 5,
    };

    const numberOfPanels = panelsToNumber[panels];

    const {hasTooltip, hasDisabled, hasLozengeText, hasCloseButton, isDismissibleOutside} = exampleState;

    const createDialogItems: CreateDialogPanel[] = [
        {
            id: 'create-campaign',
            title: 'Campaign',
            description: 'Design your email and choose to send immediately or schedule to send later.',
            icon: <NewCampaignIllustration customerType={'Direct' as any} />,
            onClick: () => {
                setDialogActive(false);
            },
            tooltipText: hasTooltip ? 'well, this is exciting' : undefined,
            isDisabled: hasDisabled ? true : undefined,
            lozengeText: hasLozengeText ? 'New' : undefined,
        },
        {
            id: 'create-list',
            title: 'List of subscribers',
            description: 'Grow your audience by uploading a file or adding new subscribers manually.',
            icon: <NewSubscriberListIllustration customerType={'Direct' as any} />,
            onClick: () => {
                setDialogActive(false);
            },
        },
        {
            id: 'create-automation',
            title: 'Automated journey',
            description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
            icon: <NewJourneyIllustration customerType={'Direct' as any} />,
            onClick: () => {
                setDialogActive(false);
            },
            // disabled: true,
        },
        {
            id: 'extra-automation',
            title: 'Extra journey',
            description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
            icon: <NewJourneyIllustration customerType={'Direct' as any} />,
            onClick: () => {
                setDialogActive(false);
            },
        },
        {
            id: 'extra-automation2',
            title: 'Extra journey2',
            description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
            icon: <NewJourneyIllustration customerType={'Direct' as any} />,
            onClick: () => {
                setDialogActive(false);
            },
        },
    ];

    const panelItems = createDialogItems.filter((panel, index) => {
        return index < numberOfPanels;
    });

    return (
        <div
            className={classNames({
                [`c-preview-dialog-${exampleState.theme}-theme`]: exampleState.theme,
            })}>
            <Button id="alert-dialog" onClick={() => setDialogActive(true)} appearance="flat-primary">
                Open dialog example
            </Button>
            {isDialogActive ? (
                <CreateDialog
                    panels={panelItems}
                    onClose={() => {
                        setDialogActive(false);
                    }}
                    hasCloseButton={hasCloseButton}
                    isDismissibleOutside={isDismissibleOutside}
                />
            ) : null}
        </div>
    );
};

const examples = [
    {
        name: 'CreateDialog',
        component: InteractiveCreateDialogExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples as createDialogExamples};
