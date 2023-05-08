import React, {useEffect, useState} from 'react';

// forms
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {EditInline} from '@cmds/edit-inline';
import {Select} from '@cmds/select';
import {Textarea} from '@cmds/textarea';
import {Toggle} from '@cmds/toggle';
import {Typeahead} from '@cmds/typeahead';
import {ColorPicker} from '@cmds/colorpicker';
import {Datepicker} from '@cmds/datepicker';
import {FormLabel} from '@cmds/form-label';
import {StatusBar} from '@cmds/status-bar';
import {Tag, TagGroup} from '@cmds/tag';
import {Radio} from '@cmds/radio';
import {Checkbox} from '@cmds/checkbox';
import {FileInput} from '@cmds/file-input';

// structure
import {ActionBar, ActionBarButton} from '@cmds/action-bar';
import {Box} from '@cmds/box';
import {Card} from '@cmds/card';
import {Steps} from '@cmds/steps';
import {Table, Tr, Td, Th} from '@cmds/table';
import {Codeblock} from '@cmds/codeblock';
import {Divider} from '@cmds/divider';
import {Tabs, Tab} from '@cmds/tabs';

// data
import {ActivityGauge} from '@cmds/activity-gauge';
import {BarChart} from '@cmds/bar-chart';
import {ChartLegend} from '@cmds/chart-legend';
import {Statistic} from '@cmds/statistic';
import {StatusBadge} from '@cmds/status-badge';

// feedback
import {Banner} from '@cmds/banner';
import {Progress} from '@cmds/progress';
import {SkeletonLoader, SkeletonLoaderItem, SkeletonLoaderRow} from '@cmds/skeleton-loader';
import {Spinner} from '@cmds/spinner';
import {Toast} from '@cmds/toast';
import {Snackbar} from '@cmds/snackbar';

// overlays
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Tooltip} from '@cmds/tooltip';
import {DrinksMenu} from '@cmds/drinks-menu';

// navigation
import {CmHeader} from '@cmds/cm-header';

// icons and labels
// icon
import {Avatar} from '@cmds/avatar';

import {Lozenge} from '@cmds/lozenge';

import {Spacing} from '@cmds/spacing';

import {Calendar} from '@cmds/calendar';
import {InlineDialog} from '@cmds/inline-dialog';

import {
    CloseIcon,
    SearchIcon,
    TickIcon,
    CopyIcon,
    CautionIcon,
    CloseCircleIcon,
    InfoIcon,
    PreviewIcon,
} from '@cmds/icon';
import {ComponentThumbnail} from './ComponentThumbnail';
import {Spacing as DocsSpacing} from '../../../components/Spacing';
import {SubNavigation, SubNavigationItem} from '@cmds/sub-navigation';

interface ComponentThumbnailMap {
    [key: string]: (href: string) => React.ReactNode;
}

export const componentThumbnails: ComponentThumbnailMap = {
    Tag: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{pointerEvents: 'none', marginLeft: '0', marginRight: '-6rem'}}>
                <TagGroup>
                    <Tag
                        id="newsletters"
                        ariaLabel="newsletters"
                        isDisabled={true}
                        isDismissible={true}
                        onDismiss={() => {}}>
                        Newsletters
                    </Tag>
                    <Tag id="winter" ariaLabel="winter" isDisabled={true} isDismissible={true} onDismiss={() => {}}>
                        Winter sales
                    </Tag>
                    <Tag id="food" ariaLabel="Food eaters" isDisabled={true} isDismissible={true} onDismiss={() => {}}>
                        Food eaters
                    </Tag>
                </TagGroup>
            </div>
        </ComponentThumbnail>
    ),
    Dialog: (href) => (
        <ComponentThumbnail href={href} scale="0.5">
            <div style={{pointerEvents: 'none', marginLeft: '-6rem', marginRight: '-6rem'}}>
                <div
                    className="cmds-dialog__inner-wrapper"
                    style={{margin: '0 auto', width: 'min(100%, 666px)', position: 'static'}}>
                    <div className="cmds-dialog__inner">
                        <div className="cmds-dialog__header">
                            <h3 className="cmds-font-size--large">Delete list?</h3>
                        </div>
                        <div className="cmds-dialog__content">
                            <DocsSpacing inside="32" between="32">
                                <div>
                                    You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its
                                    subscribers. This will not affect the same subscribers in any other lists, even if
                                    they use the same email. This action cannot be undone.
                                </div>
                                <Checkbox
                                    label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                    id="remove"
                                    name="example-dialog-delete"
                                    onChange={() => {
                                        console.log('Choice clicked');
                                    }}
                                />
                            </DocsSpacing>
                        </div>
                        <div className="cmds-dialog__footer">
                            <span className="cmds-dialog__action">
                                <Button appearance="flat-primary" id="example-dialog-action-1" onClick={() => {}}>
                                    Delete list
                                </Button>
                            </span>
                            <span className="cmds-dialog__action">
                                <Button appearance="link" id="example-dialog-action-2" onClick={() => {}}>
                                    No, cancel
                                </Button>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </ComponentThumbnail>
    ),
    InlineDialog: (href) => (
        <ComponentThumbnail href={href} scale="0.7">
            <div style={{pointerEvents: 'none', marginLeft: '2rem', marginTop: '-11rem'}}>
                <InlineDialog
                    offset={{top: '50px'}}
                    autofocus={false}
                    id="thumb-dialog"
                    isDialogControlledOpen={true}
                    isFocusTrapEnabled={false}
                    triggerButtonSlot={
                        <Button id="search-filter" appearance="secondary" onClick={() => {}}>
                            All types
                        </Button>
                    }
                    contentSlot={
                        <Spacing inside="base">
                            <Checkbox
                                id="lists"
                                name="recipient-type"
                                onChange={() => {}}
                                label="Lists"
                            />
                            <Checkbox
                                id="segments"
                                name="recipient-type"
                                onChange={() => {}}
                                label="Segments"
                            />
                            <Checkbox
                                id="engagement-segments"
                                name="recipient-type"
                                onChange={() => {}}
                                label="Engagement segments"
                            />
                        </Spacing>
                    }
                />
            </div>
        </ComponentThumbnail>
    ),
    Calendar: (href) => (
        <ComponentThumbnail href={href} scale="0.55">
            <div style={{pointerEvents: 'none', marginTop: '4rem'}}>
                <Calendar
                    onSelectStartDate={() => {}}
                    onSelectEndDate={() => {}}
                    type="single-date"
                    onSelectDate={() => {}}
                    id="calendar"
                    date={{year: undefined, month: undefined, day: undefined}}
                />
            </div>
        </ComponentThumbnail>
    ),
    FormLabel: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <FormLabel type="single" htmlFor="single-id">
                Form label or legend
            </FormLabel>
        </ComponentThumbnail>
    ),
    StatusBar: (href) => (
        <ComponentThumbnail href={href} scale="1">
            <StatusBar level={1} />
        </ComponentThumbnail>
    ),
    Input: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <Input label="Your name" id="preview" />
        </ComponentThumbnail>
    ),
    ActionBar: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{width: '1000px'}}>
                <ActionBar
                    descriptionSlot={
                        <React.Fragment>
                            <div>1 campaign selected</div>
                            <div>
                                <Button
                                    appearance="link"
                                    onClick={() => {
                                        console.log('Clicked the action');
                                    }}>
                                    Select All
                                </Button>
                            </div>
                        </React.Fragment>
                    }
                    actionSlot={[
                        <ActionBarButton
                            icon={<PreviewIcon size="base" />}
                            text="Preview"
                            onClick={() => {
                                console.log('preview clicked');
                            }}
                        />,
                        <ActionBarButton
                            icon={<CopyIcon size="base" />}
                            text="Copy"
                            onClick={() => {
                                console.log('Copy button clicked');
                            }}
                        />,
                    ]}
                />
            </div>
        </ComponentThumbnail>
    ),
    Datepicker: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <Datepicker
                isDateError={false}
                date={{year: '2018', month: '12', day: '11'}}
                label="Date"
                id="date"
                onDateChange={() => {}}
                validateErrorMessage="Invalid"
            />
        </ComponentThumbnail>
    ),
    Button: (href) => (
        <ComponentThumbnail href={href} scale="0.8">
            <div className="cmds-g-layout-grouping" style={{justifyContent: 'center'}}>
                <Button id="wat" appearance="flat-primary">
                    Button
                </Button>

                <Button id="cancel" appearance="link">
                    Cancel
                </Button>
            </div>
        </ComponentThumbnail>
    ),
    Choice: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{marginLeft: '5rem'}}>
                <Choice
                    appearance="panel"
                    onChange={() => {}}
                    id="choice_1"
                    label="Pears"
                    name="choices"
                />
                <Choice
                    appearance="panel"
                    checked={true}
                    onChange={() => {}}
                    id="choice_2"
                    label="Grapes"
                    name="choices"
                />
            </div>
        </ComponentThumbnail>
    ),
    Radio: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{marginLeft: '5rem'}}>
                <Radio checked={true} onChange={() => {}} id="songs-pre-selected_1" label="Radio one" name="choices" />
                <Radio
                    checked={false}
                    onChange={() => {}}
                    id="songs-pre-selected_1"
                    label="Radio two"
                />
            </div>
        </ComponentThumbnail>
    ),
    Checkbox: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{marginLeft: '5rem'}}>
                <Checkbox
                    checked={true}
                    onChange={() => {}}
                    id="songs-pre-selected_1"
                    label="Checkbox" />
            </div>
        </ComponentThumbnail>
    ),
    ColorPicker: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{display: 'flex', justifyContent: 'center'}}>
                <ColorPicker color="#7856ff" onChange={() => {}} id="testymctest" />
            </div>
        </ComponentThumbnail>
    ),
    Codeblock: (href) => (
        <ComponentThumbnail href={href} scale="0.75">
            <Codeblock language="html">
                {`<Spacing below="xx-large">
    <Spacing between="base">
        <h1 className="doc-h1">Layering</h1>
        <p className="doc-shortdesc">
            The layering values are used to update stacking order if elements need to be visible on top of other elements.
        </p>
    </Spacing>
</Spacing>`}
            </Codeblock>
        </ComponentThumbnail>
    ),
    Divider: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <p>A divider appears below this paragraph.</p>
            <Divider spacing="base" />
            <p>A divider appears above this paragraph.</p>
        </ComponentThumbnail>
    ),
    Steps: (href) => (
        <ComponentThumbnail href={href} scale="0.7">
            <Steps step={1} status="completed" title="Your domain">
                <div>@ripcurl.com.au</div>
            </Steps>
            <Steps step={2} status="active" title="DNS settings">
                <div>@ripcurl.com.au</div>
            </Steps>
        </ComponentThumbnail>
    ),
    Table: (href) => (
        <ComponentThumbnail href={href} scale="0.7">
            <div style={{marginTop: '2rem'}}>
                <Table id="component-thumb">
                    <thead>
                        <tr>
                            <Th textAlign="left">Campaign</Th>
                            <Th width="40%" textAlign="right">
                                Subscribers
                            </Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td verticalAlign="middle">Control</Td>
                            <Td verticalAlign="middle" textAlign="right">
                                14,678
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">Battlesong</Td>
                            <Td verticalAlign="middle" textAlign="right">
                                1,204
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">When The Night is Over</Td>
                            <Td verticalAlign="middle" textAlign="right">
                                98
                            </Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </ComponentThumbnail>
    ),
    Banner: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{width: '500px', transform: 'translateX(0)'}}>
                <Banner id="banner-thumb" appearance="info" heading="Your engagement segments are being calculated">
                    <p>
                        It can take up to 48 hours to set up your engagement segments for the first time, but it’s
                        usually less.
                    </p>
                </Banner>
            </div>
        </ComponentThumbnail>
    ),
    Progress: (href) => (
        <ComponentThumbnail href={href} scale="0.75">
            <div style={{width: '300px'}}>
                <Progress percent={(3 / 5) * 100}>You have completed 3 of 5 actions</Progress>
            </div>
        </ComponentThumbnail>
    ),
    SkeletonLoader: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{width: '500px'}}>
                <SkeletonLoader>
                    <SkeletonLoaderItem width="50%" />
                    <SkeletonLoaderItem width="20%" />
                    <SkeletonLoaderRow>
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                        <SkeletonLoaderItem width="25%" />
                    </SkeletonLoaderRow>
                    <SkeletonLoaderRow>
                        <SkeletonLoaderItem width="30%" />
                        <SkeletonLoaderItem width="30%" />
                        <SkeletonLoaderItem width="20%" />
                        <SkeletonLoaderItem width="20%" />
                    </SkeletonLoaderRow>
                </SkeletonLoader>
            </div>
        </ComponentThumbnail>
    ),
    Spinner: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <Spinner size="large" />
        </ComponentThumbnail>
    ),
    Toast: (href) => (
        <ComponentThumbnail href={href} scale="0.8">
            <Toast id="toastymctoast" appearance="success">
                <p>
                    Successfully deleted ‘21 places to visit in 2021 (copy)’ and moved to Deleted
                </p>
            </Toast>
        </ComponentThumbnail>
    ),
    Snackbar: (href) => (
        <ComponentThumbnail href={href} scale="0.8">
            <div className="cmds-g-layout-horizontal-center" style={{marginRight: '-2rem', marginLeft: '-2rem'}}>
                <Snackbar
                    id="thumbnail"
                    iconSlot={<CloseCircleIcon />}
                    action={{
                        onClick: () => {},
                        buttonText: 'Retry',
                    }}>
                    An error occurred while saving
                </Snackbar>
            </div>
        </ComponentThumbnail>
    ),
    Avatar: (href) => (
        <ComponentThumbnail href={href} scale="0.8">
            <div
                className="cmds-g-layout-horizontal-center cmds-g-layout-grouping"
                style={{marginRight: '-2rem', marginLeft: '-2rem'}}>
                <Avatar
                    id="avatar-browse-thumbnail"
                    avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                    hasValidAvatarUrl={true}
                />
                <Avatar id="avatar-browse-thumbnail-2" name="Samantha Crome" />
                <Avatar id="avatar-browse-thumbnail-3" />
            </div>
        </ComponentThumbnail>
    ),
    Modal: (href) => (
        <ComponentThumbnail href={href} scale="0.5">
            <div style={{pointerEvents: 'none', marginLeft: '-6rem', marginRight: '-6rem'}}>
                <div
                    className="cmds-dialog__inner-wrapper"
                    style={{margin: '0 auto', width: 'min(100%, 666px)', position: 'static'}}>
                    <div className="cmds-dialog__inner">
                        <div className="cmds-dialog__content">
                            <Spacing inside="medium" horizontal="large">
                                <Spacing below="medium" top="small">
                                    <h3 style={{fontSize: '28px', fontWeight: 500}}>Are you sure you want to skip?</h3>
                                </Spacing>
                                <Spacing below="tiny">
                                    <p>
                                        Completing these actions will help you to get a good start, and get the most out
                                        of Campaign Monitor.
                                    </p>
                                </Spacing>
                            </Spacing>
                        </div>
                        <div className="cmds-dialog__footer">
                            <Spacing horizontal="small" bottom="base">
                                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                    <Spacing right="small">
                                        <Button appearance="flat-primary" id="example-modal-action-1" onClick={() => {}}>
                                            Skip
                                        </Button>
                                    </Spacing>
                                    <Button id="example-modal-action-2" appearance="link" onClick={() => {}}>
                                        No, cancel
                                    </Button>
                                </div>
                            </Spacing>
                        </div>
                    </div>
                </div>
            </div>
        </ComponentThumbnail>
    ),
    OverflowMenu: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{marginLeft: '3rem', marginTop: '-7rem'}}>
                <OverflowMenu id="campaigns" position="bottom-right" isActive={true}>
                    <OverflowMenuItem id="over-1" onClick={() => {}}>
                        Duplicate
                    </OverflowMenuItem>
                    <OverflowMenuItem id="over-2" onClick={() => {}}>
                        Run a design and spam test
                    </OverflowMenuItem>
                    <OverflowMenuItem id="over-3" isDestructiveAction={true} onClick={() => {}}>
                        Delete
                    </OverflowMenuItem>
                </OverflowMenu>
            </div>
        </ComponentThumbnail>
    ),
    Tooltip: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{marginLeft: '9.5rem', marginTop: '-10rem'}}>
                <Tooltip
                    isActive={true}
                    id="browse-tooltip-example"
                    isCssControlled={false}
                    isInline={true}
                    tooltipTriggerSlot={<InfoIcon size="16" />}
                    tooltipSlot={
                        <div>
                            <span>
                                We’ll analyse your subject based on length and words used. We’ll then suggest if you
                                should review it or if it’s good to go.
                            </span>
                        </div>
                    }
                    position="bottom-center"
                />
            </div>
        </ComponentThumbnail>
    ),
    BrowserSupport: (href) => <ComponentThumbnail href={href} scale="0.6"></ComponentThumbnail>,
    DrinksMenu: (href) => (
        <ComponentThumbnail href={href} scale="0.6">
            <div style={{marginRight: '-8.65rem', marginTop: '-10.75rem', position: 'relative'}}>
                <div
                    className="cmds-drinks-menu-panel is-active js-drinks-menu-panel-primary cmds-drinks-menu-panel--horizontal-spacing-medium cmds-drinks-menu-panel--primary"
                    style={{
                        position: 'absolute',
                        transform: 'none',
                        zIndex: '2',
                    }}>
                    <div className="cmds-drinks-menu-panel__header">
                        <h2 className="cmds-typography-subtitle">Assistant</h2>
                        <div className="cmds-drinks-menu-panel__controls">
                            <button
                                onClick={() => {
                                    console.log('clicked DrinksMenu button');
                                }}
                                type="button"
                                className="cmds-drinks-menu-panel__control-button">
                                <CloseIcon size="base" />
                            </button>
                        </div>
                    </div>
                    <div className="cmds-drinks-menu-panel__contents">
                        <div className="cmds-drinks-menu-panel__contents-inner">
                            <Spacing bottom="small">
                                <h3 className="cmds-typography-subtitle">1 issue</h3>
                            </Spacing>
                            <div className="c-suggestion-item c-suggestion-item--issue">
                                <div className="c-suggestion-item__inner">
                                    <div className="c-suggestion-item__indicator"></div>
                                    <div className="c-suggestion-item__content">
                                        <div className="c-suggestion-item__label cmds-typography-mini">Design</div>
                                        <h3 className="c-suggestion-item__title">The countdown timer has expired</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ComponentThumbnail>
    ),
    Icon: (href) => (
        <ComponentThumbnail href={href} scale="1">
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <div className="cmds-g-layout-grouping">
                    <div style={{color: '#000'}}>
                        <CloseCircleIcon size="32" />
                    </div>
                    <div style={{color: 'orange'}}>
                        <CautionIcon size="32" />
                    </div>
                    <div style={{color: 'blue'}}>
                        <InfoIcon size="32" />
                    </div>
                </div>
            </div>
        </ComponentThumbnail>
    ),
    Lozenge: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{display: 'flex', justifyContent: 'center'}}>
                <Lozenge appearance="dark">Advanced</Lozenge>
            </div>
        </ComponentThumbnail>
    ),
    ActivityGauge: (href) => (
        <ComponentThumbnail href={href} scale="0.6">
            <div style={{display: 'flex', justifyContent: 'center'}}>
                <ActivityGauge
                    heading="New subscribers"
                    id="new-subscribers"
                    periodOfTime="30 days"
                    comparisonDataA={{value: 156608, percentage: 50}}
                    comparisonDataB={{value: 160009, percentage: 40}}
                    statusBadgeSlot={
                        <StatusBadge
                            id="activity-gauge-example-2"
                            data={{
                                value: 4.99,
                                result: 'reduction',
                                status: 'positive',
                            }}
                        />
                    }
                />
            </div>
        </ComponentThumbnail>
    ),
    BarChart: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <BarChart
                data={[
                    {
                        id: 'a',
                        maxValue: 100,
                        value: 90,
                    },
                    {
                        id: 'b',
                        maxValue: 1000,
                        value: 800,
                    },
                    {
                        id: 'c',
                        maxValue: 100,
                        value: 5,
                    },
                    {
                        id: 'd',
                        maxValue: 100,
                        value: 23,
                    },
                ]}
            />
        </ComponentThumbnail>
    ),
    ChartLegend: (href) => (
        <ComponentThumbnail href={href} scale="0.7">
            <div style={{width: '400px'}}>
                <ChartLegend
                    data={[
                        {
                            displayValue: 'Item 1',
                            id: 'a',
                            shade: '100',
                        },
                        {
                            displayValue: 'Item 2',
                            id: 'b',
                            shade: '300',
                        },
                        {
                            displayValue: 'Item 3',
                            id: 'c',
                            shade: '500',
                        },
                        {
                            displayValue: 'Item 4',
                            id: 'd',
                            shade: '700',
                        },
                        {
                            displayValue: 'Item 5',
                            id: 'e',
                            shade: '900',
                        },
                    ]}
                />
            </div>
        </ComponentThumbnail>
    ),
    Statistic: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{display: 'flex', justifyContent: 'center'}}>
                <Statistic id="whole-number-value" isValuePercentage={false} label="Emails sent" value={354855.9999} />
            </div>
        </ComponentThumbnail>
    ),
    StatusBadge: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{display: 'flex', justifyContent: 'center'}}>
                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                    <StatusBadge id="positive-growth" result="growth" status="positive" />

                    <StatusBadge id="positive-reduction" result="reduction" status="positive" />

                    <StatusBadge badgeValue={8.6} id="negative-reduction-value" result="reduction" status="negative" />
                </div>
            </div>
        </ComponentThumbnail>
    ),
    Spacing: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div className="cmds-docs-spacing-bg-between">
                <Spacing between="small">
                    <div>wrap content</div>
                    <div>apply spacing inside or outside</div>
                    <div>apply outside spacing</div>
                    <div>apply children spacing</div>
                </Spacing>
            </div>
        </ComponentThumbnail>
    ),
    CmHeader: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{width: '1100px'}}>
                <CmHeader
                    {...{
                        permissions: {
                            automation: true,
                            campaigns: true,
                            insights: true,
                            integrations: true,
                            overview: true,
                            subscribers: true,
                            transactional: true,
                            notificationCenter: true,
                            setupguide: false,
                            admin: true,
                            templates: true,
                            chromeOptions: 'all',
                        },
                        actions: {
                            actionOnNotification: () => {},
                        },

                        notifications: [
                            {
                                title: 'Protect your subscribers’ data',
                                message:
                                    'Enable two-step verification to add a second layer of protection to your account.',
                                linkText: 'Set up now',
                                notificationType: 1,
                                link: '',
                                read: false,
                                seen: false,
                                timestamp: '2 hours ago',
                                timestampUtc: '2 hours ago blah',
                            },
                        ],
                        accountId: '123',
                        active: 'automation',
                        clients: [],
                        accountType: 'Direct',
                        backgroundColor: 'ffffff',
                        billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                        billingPlanSelected: true,
                        clientName: 'chrisw',
                        clientId: '7A9C2FC7378FE3A5',
                        email: 'chrisw@campaignmonitor.com',
                        logoUrl: '',
                        name: 'Chris',

                        siteName: 'Campaign Monitor',
                    }}
                />
            </div>
        </ComponentThumbnail>
    ),
    CardLayout: (href) => (
        <ComponentThumbnail href={href} scale="0.75">
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridGap: '1rem'}}>
                <div
                    className="cmds-docs-spacing-bg-between"
                    style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                    A
                </div>
                <div
                    className="cmds-docs-spacing-bg-between"
                    style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                    B
                </div>
                <div
                    className="cmds-docs-spacing-bg-between"
                    style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                    C
                </div>
                <div
                    className="cmds-docs-spacing-bg-between"
                    style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                    D
                </div>
                <div
                    className="cmds-docs-spacing-bg-between"
                    style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                    E
                </div>
                <div
                    className="cmds-docs-spacing-bg-between"
                    style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                    F
                </div>
                <div
                    className="cmds-docs-spacing-bg-between"
                    style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                    G
                </div>
                <div
                    className="cmds-docs-spacing-bg-between"
                    style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                    H
                </div>
            </div>
        </ComponentThumbnail>
    ),
    EditInline: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{marginLeft: '2rem'}}>
                <EditInline
                    label="Rename"
                    editButtonText="Rename"
                    id="default"
                    onChange={() => {}}
                    value={'Campaign name'}
                />
            </div>
        </ComponentThumbnail>
    ),
    FileInput: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{marginLeft: '-1rem', marginRight: '-1rem'}}>
                <FileInput
                    label="Zip file with images"
                    description="The maximum file size is 20MB."
                    id="browse-components"
                    onChange={() => {}}
                    placeholder="Select file or drop it here"
                />
            </div>
        </ComponentThumbnail>
    ),
    Tabs: (href) => (
        <ComponentThumbnail href={href} scale="0.85">
            <div style={{width: '600px'}}>
                <Tabs appearance="dark" id="tab-thumb" label="Tabs example">
                    <Tab id="tab-id-1" title="Guidelines">
                        Tabs should group similar information on the same page. Tab labels should clearly and simply
                        describe the associated tab’s content, setting user expectations for what is within the tab.
                    </Tab>
                    <Tab id="tab-id-2" title="Technical specification">
                        Tab content
                    </Tab>
                    <Tab id="tab-id-3" title="Design specification">
                        Tab content
                    </Tab>
                </Tabs>
            </div>
        </ComponentThumbnail>
    ),
    Card: (href) => (
        <ComponentThumbnail href={href} scale="0.4">
            <Card
                actions={[
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {},
                        isDestructiveAction: true,
                    },
                ]}
                id="card"
                href="#"
                title="Girl we got a good thing, you know where this is heading, just a couple lovebirds"
                thumbnailUrl="https://i.iheart.com/v3/re/new_assets/5c9118c1f65d2316aa129ff4?ops=contain(740,0)"
                label="Girl we got a good thing">
                Girl we got a good thing, you know where this is heading, just a couple lovebirds
            </Card>
        </ComponentThumbnail>
    ),
    Box: (href) => (
        <ComponentThumbnail href={href} scale="0.6">
            <div style={{marginLeft: '-4rem', marginRight: '-4rem'}}>
                <Box id="thumbnail-example" appearance="light">
                    <Spacing between="base" horizontal="medium" vertical="medium">
                        <h2 className="cmds-heading-sub-title">Send your first email</h2>
                        <p>Try our drag-and-drop email builder</p>
                        <Button id="box-thumb-button" appearance="flat-primary">
                            Create
                        </Button>
                    </Spacing>
                </Box>
            </div>
        </ComponentThumbnail>
    ),
    Select: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <Select id="select-beverage" label="Pick a tea" placeholderText="Choose a beverage" onChange={() => {}}>
                <option>Green tea</option>
                <option>Filter coffee</option>
                <option>Full cream milk</option>
                <option>Chocolate milk</option>
                <option>Berry fruit juice</option>
                <option>Vegetable juice</option>
                <option>Vegan protein shake</option>
                <option>Coca Cola</option>
                <option>Coke No Sugar</option>
                <option>Sprite</option>
                <option>Tap water</option>
                <option>Sparkling water</option>
            </Select>
        </ComponentThumbnail>
    ),
    Textarea: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <Textarea id="textarea-description" label="Paste HTML" />
        </ComponentThumbnail>
    ),
    Toggle: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div className="cmds-g-layout-grouping" style={{justifyContent: 'center'}}>
                <Toggle
                    name="toggle-toggle"
                    id="toggle-email-notification"
                    hideLabel={true}
                    label="Email notifications for updates"
                    onChange={() => {}}
                />
                <Toggle
                    name="toggle-toggle"
                    id="toggle-email-notification"
                    hideLabel={true}
                    label="Email notifications for updates"
                    onChange={() => {}}
                    checked={true}
                />
            </div>
        </ComponentThumbnail>
    ),
    Typeahead: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <Typeahead
                id="Default"
                label="Default typeahead"
                hideLabel={false}
                onChange={() => {}}
                data={[
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ]}
                placeholder="Select your name"
            />
        </ComponentThumbnail>
    ),
    SubNavigation: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <SubNavigation>
                <SubNavigationItem
                    appearance="primary"
                    name="Chris Wright"
                    to="https://google.com"
                    linkType="external"
                />
                <SubNavigationItem appearance="primary" name="Ryan Yu" to="/overview/getstarted" linkType="internal" />
                <SubNavigationItem
                    appearance="primary"
                    name="Georgie Cooke"
                    to="/components/sub-navigation"
                    linkType="internal"
                />
            </SubNavigation>
        </ComponentThumbnail>
    ),
};
