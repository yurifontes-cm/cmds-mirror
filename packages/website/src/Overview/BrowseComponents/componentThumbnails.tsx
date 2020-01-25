import React from 'react';

// forms
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {EditInline} from '@cmds/edit-inline';
import {Select} from '@cmds/select';
import {Textarea} from '@cmds/textarea';
import {Toggle} from '@cmds/toggle';
import {Typeahead} from '@cmds/typeahead';
import {ColorPicker, ColorPickerDemo} from '@cmds/colorpicker';


// structure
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

// overlays
import {Modal, ModalDemo} from '@cmds/modal';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Tooltip} from '@cmds/tooltip';

// navigation
import {CmHeader} from '@cmds/cm-header';

// icons and labels
// icon
import {Lozenge} from '@cmds/lozenge';

import {Spacing} from '@cmds/spacing';

import {SearchIcon, TickIcon, CautionIcon, CloseCircleIcon, InfoIcon} from '@cmds/icon';
import {ComponentThumbnail} from './ComponentThumbnail';

interface ComponentThumbnailMap {
    [key: string]: (href: string) => React.ReactNode;
}

export const componentThumbnails: ComponentThumbnailMap = {
           Input: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <Input label="Your name" id="preview" />
               </ComponentThumbnail>
           ),
           Button: (href) => (
               <ComponentThumbnail href={href} scale="0.8">
                   <div className="cmds-g-layout-grouping" style={{'justify-content': 'center'}}>
                       <Button appearance="primary">Button</Button>

                       <Button appearance="link">Cancel</Button>
                   </div>
               </ComponentThumbnail>
           ),
           Choice: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div style={{'margin-left': '5rem'}}>
                       <Choice
                           checked={true}
                           onChange={() => {}}
                           id="songs-pre-selected_1"
                           label="Radio"
                           name="choices"
                       />
                       <Choice
                           type="checkbox"
                           checked={true}
                           onChange={() => {}}
                           id="songs-pre-selected_1"
                           label="Checkbox"
                           name="choices"
                       />
                   </div>
               </ComponentThumbnail>
           ),
           ColorPicker: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div style={{display: 'flex', 'justifyContent': 'center'}}>
                       <ColorPicker defaultColor="#7856ff" />
                       {/* <ColorPickerDemo /> */}
                   </div>
               </ComponentThumbnail>
           ),
           Codeblock: (href) => (
               <ComponentThumbnail href={href} scale="0.75">
                   <Codeblock language="html">
                       {`<Spacing outsideSize="xx-large">
    <Spacing childrenSize="base">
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
               <ComponentThumbnail href={href} scale="0.5">
                   <div style={{width: '400px', transform: 'translateX(-90px)'}}>
                       <Table>
                           <thead>
                               <tr>
                                   <Th textAlign="left">Campaign</Th>
                                   <Th width="19%" textAlign="right">
                                       Order
                                   </Th>
                               </tr>
                           </thead>
                           <tbody>
                               <tr>
                                   <Td verticalAlign="middle">One</Td>
                                   <Td verticalAlign="middle" textAlign="right">
                                       1
                                   </Td>
                               </tr>
                               <tr>
                                   <Td verticalAlign="middle">Two</Td>
                                   <Td verticalAlign="middle" textAlign="right">
                                       2
                                   </Td>
                               </tr>
                               <tr>
                                   <Td verticalAlign="middle">Three</Td>
                                   <Td verticalAlign="middle" textAlign="right">
                                       3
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
                       <Banner appearance="info" heading="Your engagement segments are being calculated">
                           <p>
                               It can take up to 48 hours to set up your engagement segments for the first time, but
                               it’s usually less.
                           </p>
                       </Banner>
                   </div>
               </ComponentThumbnail>
           ),
           Progress: (href) => (
               <ComponentThumbnail href={href} scale="0.75">
                   <div style={{width: '300px', transform: 'translateX(-28px)'}}>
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
                   <Toast id="toastymctoast">
                       <h3 className="cmds-toast__heading">Campaign copied</h3>
                       <p>Success!</p>
                   </Toast>
               </ComponentThumbnail>
           ),
           Modal: (href) => (
               <ComponentThumbnail href={href} scale="0.5">
                   <div>
                       <ModalDemo>
                           <p>Nope</p>
                        </ModalDemo>
                   </div>
               </ComponentThumbnail>
           ),
           OverflowMenu: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div style={{display: 'flex', 'justify-content': 'center'}}>
                       <OverflowMenu id="campaigns" position="bottom-right">
                           <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                           <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>
                               Run a design and spam test
                           </OverflowMenuItem>
                           <OverflowMenuItem isDestructiveAction={true} onClick={() => console.log('Delete!')}>
                               Delete
                           </OverflowMenuItem>
                       </OverflowMenu>
                   </div>
               </ComponentThumbnail>
           ),
           Tooltip: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div style={{transform: 'translateY(-200%)'}}>
                       <Tooltip
                           isActive={true}
                           id="fourth-tooltip-example"
                           cssControlled={false}
                           isInline={false}
                           position="bottom-center">
                           <p style={{textAlign: 'center'}}>Some info</p>
                           <span>Something informative</span>
                       </Tooltip>
                   </div>
               </ComponentThumbnail>
           ),
           Icon: (href) => (
               <ComponentThumbnail href={href} scale="1">
                   <div style={{display: 'flex', 'align-items': 'center', 'justify-content': 'center'}}>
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
                   <div style={{display: 'flex', 'justify-content': 'center'}}>
                       <Lozenge appearance="light">Advanced</Lozenge>
                   </div>
               </ComponentThumbnail>
           ),
           ActivityGauge: (href) => (
               <ComponentThumbnail href={href} scale="0.6">
                   <div style={{display: 'flex', justifyContent: 'center'}}>
                       <ActivityGauge
                           comparisonPercentage={40}
                           comparisonValue={160009}
                           heading="New subscribers"
                           id="new-subscribers"
                           periodOfTime="30 days"
                           statusBadgeResult="reduction"
                           statusBadgeStatus="positive"
                           statusBadgeValue={4.99}
                           value={156608}
                           valuePercentage={50}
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
                   <div style={{display: 'flex', 'justify-content': 'center'}}>
                       <Statistic
                           id="whole-number-value"
                           isValuePercentage={false}
                           label="Emails sent"
                           value={354855.9999}
                       />
                   </div>
               </ComponentThumbnail>
           ),
           StatusBadge: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div style={{display: 'flex', justifyContent: 'center'}}>
                       <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                           <StatusBadge id="positive-growth" result="growth" status="positive" />

                           <StatusBadge id="positive-reduction" result="reduction" status="positive" />

                           <StatusBadge
                               badgeValue={8.6}
                               id="negative-reduction-value"
                               result="reduction"
                               status="negative"
                           />
                       </div>
                   </div>
               </ComponentThumbnail>
           ),
           Spacing: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div className="doc-c-bg-grey-box">
                       <Spacing insideSize="small" childrenSize="small">
                           <div className="doc-c-bg-medium">Spacing.</div>
                           <div className="doc-c-bg-medium">Spacing.</div>
                       </Spacing>
                   </div>
               </ComponentThumbnail>
           ),
           CmHeader: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div style={{width: '1100px'}}>
                       <CmHeader
                           {...{
                               active: 'automation',
                               accountType: 'Direct',
                               backgroundColor: 'ffffff',
                               billingPlanSource: '87DD930BBF7CF572F0C37F9A767567B045DDE021D1D8496A',
                               billingPlanSelected: true,
                               clientName: 'chrisw',
                               clientId: '7A9C2FC7378FE3A5',
                               email: 'chrisw@campaignmonitor.com',
                               logoUrl: '',
                               name: 'Chris',
                               permissions: {
                                   automation: true,
                                   campaigns: true,
                                   insights: true,
                                   integrations: true,
                                   overview: true,
                                   subscribers: true,
                                   transactional: true,
                               },
                               siteName: 'Campaign Monitor',
                           }}
                       />
                   </div>
               </ComponentThumbnail>
           ),
           CardLayout: (href) => (
               <ComponentThumbnail href={href} scale="0.75">
                   <div style={{display: 'grid', 'grid-template-columns': '1fr 1fr 1fr', 'grid-gap': '1rem'}}>
                       <div className="doc-c-bg-grey-box" style={{textAlign: 'center'}}>
                           A
                       </div>
                       <div className="doc-c-bg-grey-box" style={{textAlign: 'center'}}>
                           B
                       </div>
                       <div className="doc-c-bg-grey-box" style={{textAlign: 'center'}}>
                           C
                       </div>
                       <div className="doc-c-bg-grey-box" style={{textAlign: 'center'}}>
                           D
                       </div>
                       <div className="doc-c-bg-grey-box" style={{textAlign: 'center'}}>
                           E
                       </div>
                       <div className="doc-c-bg-grey-box" style={{textAlign: 'center'}}>
                           F
                       </div>
                       <div className="doc-c-bg-grey-box" style={{textAlign: 'center'}}>
                           G
                       </div>
                       <div className="doc-c-bg-grey-box" style={{textAlign: 'center'}}>
                           H
                       </div>
                   </div>
               </ComponentThumbnail>
           ),
           EditInline: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div style={{'margin-left': '2rem'}}>
                       <EditInline
                           editButtonText="Rename"
                           id="default"
                           isEditable={true}
                           onCancelEditable={() => {}}
                           onChange={() => {}}
                           onEnterEditable={() => {}}
                           value={'Campaign name'}
                       />
                   </div>
               </ComponentThumbnail>
           ),
           Input: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <Input label="Your name" id="preview" />
               </ComponentThumbnail>
           ),
           Tabs: (href) => (
               <ComponentThumbnail href={href} scale="0.75">
                   <div style={{width: '400px'}}>
                       <Tabs label="Label for tab group">
                           <Tab id="tab-id-1" title="Settings">
                               Tab content
                           </Tab>
                           <Tab id="tab-id-2" title="Component">
                               Tab content
                           </Tab>
                           <Tab id="tab-id-3" title="API">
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
                               onClick: () => {
                                   console.log('you clicked delete:', id);
                               },
                               isDestructiveAction: true,
                           },
                       ]}
                       id="card"
                       href="#"
                       title="Living in Another World"
                       thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1"
                       label="Living in Another World">
                       There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a
                       part that won’t let go
                   </Card>
               </ComponentThumbnail>
           ),
           Box: (href) => (
               <ComponentThumbnail href={href} scale="0.5">
                   <div style={{width: '400px', transform: 'translateX(-75px)'}}>
                       <Box appearance="light">
                           <Spacing childrenSize="base" insideHorizontalSize="medium" insideVerticalSize="medium">
                               <h2 className="cmds-heading-sub-title">Send your first email</h2>
                               <p>Try our drag-and-drop email builder</p>
                               <Button appearance="primary">Create</Button>
                           </Spacing>
                       </Box>
                   </div>
               </ComponentThumbnail>
           ),
           Select: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <Select
                       id="select-beverage"
                       label="Pick a tea"
                       placeholderText="Choose a beverage"
                       onChange={() => {}}>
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
               <ComponentThumbnail href={href} scale="0.8">
                   <Textarea id="textarea-description" label="Paste HTML" />
               </ComponentThumbnail>
           ),
           Toggle: (href) => (
               <ComponentThumbnail href={href} scale="0.9">
                   <div className="cmds-g-layout-grouping" style={{'justify-content': 'center'}}>
                       <Toggle
                           id="toggle-email-notification"
                           hideLabel={true}
                           label="Email notifications for updates"
                           onChange={() => {}}
                       />
                       <Toggle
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
       };
