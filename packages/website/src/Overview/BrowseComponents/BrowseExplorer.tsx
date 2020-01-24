import React, {useState, useEffect} from 'react';
import {Spacing} from '@cmds/spacing';

import {SearchIcon, TickIcon, CautionIcon, CloseCircleIcon, InfoIcon} from '@cmds/icon';
import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';
import {ComponentThumbnail} from './ComponentThumbnail';

// forms
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {EditInline} from '@cmds/edit-inline';
import {Select} from '@cmds/select';
import {Textarea} from '@cmds/textarea';
import {Toggle} from '@cmds/toggle';
import {Typeahead} from '@cmds/typeahead';

// structure
import {Box} from '@cmds/box';
import {Card} from '@cmds/card';
import {Steps} from '@cmds/steps';
import {Table, Tr, Td, Th} from '@cmds/table';
import {Codeblock} from '@cmds/codeblock';
import {Divider} from '@cmds/divider';
import {Tabs, Tab} from '@cmds/tabs';

// feedback
import {Banner} from '@cmds/banner';
import {Progress} from '@cmds/progress';
import {SkeletonLoader} from '@cmds/skeleton-loader';
import {Spinner} from '@cmds/spinner';
import {Toast} from '@cmds/toast';

// overlays
import {Modal} from '@cmds/modal';
import {OverflowMenu} from '@cmds/overflow-menu';
import {Tooltip} from '@cmds/tooltip';

// icons and labels
// icon
import {Lozenge} from '@cmds/lozenge';

import './browse-explorer.scss';




configure({
    ignoreTags: [],
});
/**
 * Todo:
 * 1. Add component previews for easy components
 * 2. Export contents of hard to get to components (modal/colorpicker/overflowmenu)
 * 3. Refine component previews
 */


// {componentThumbnails[cmdsComponent.label]}

const categoryNameMap = {
    'data-visualization': {
        label: 'Data visualization',
        description: 'Compoennts that are for displaying data visually',
        order: 7,
    },
    'icons-labels': {
        label: 'Icons & labels',
        description: 'Components that are of a presentational nature',
        order: 6,
    },
    'overlays': {
        label: 'Overlays',
        description: 'Components that allow you to interact outside your existing context',
        order: 5,
    },
    'layout': {
        label: 'Layout',
        description: 'Managing page layout',
        order: 8,
    },
    'navigation': {
        label: 'Navigation',
        description: 'Navigating and shit',
        order: 9,
    },
    'templates': {
        label: 'Templates',
        description: 'Structural templates',
        order: 10,
    },
    'forms': {
        label: 'Forms',
        description: 'Interactive elements for user interaction',
        order: 1,
    },
    'structure': {
        label: 'Structure',
        description: 'Components that frame other components',
        order: 3,
    },
    'feedback-indicators': {
        label: 'Feedback indicators',
        description: 'Components which give the user feedback',
        order: 4,
    }
}

const componentThumbnails = {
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
                <Choice checked={true} onChange={() => {}} id="songs-pre-selected_1" label="Radio" name="choices" />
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
            No thumbnail yet.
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
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    Table: (href) => (
        <ComponentThumbnail href={href} scale="0.5">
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
        </ComponentThumbnail>
    ),
    Banner: (href) => (
        <ComponentThumbnail href={href} scale="0.4">
            <div style={{width: '500px', transform: 'translateX(-25%)'}}>
                <Banner appearance="info" heading="Your engagement segments are being calculated">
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
            <div style={{width: '300px', transform: 'translateX(-28px)'}}>
                <Progress percent={(3 / 5) * 100}>You have completed 3 of 5 actions</Progress>
            </div>
        </ComponentThumbnail>
    ),
    SkeletonLoader: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    Spinner: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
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
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    OverflowMenu: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    Tooltip: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            <div style={{transform: 'translateY(-200%)'}}>
            <Tooltip isActive={true} id="fourth-tooltip-example" cssControlled={false} isInline={false} position="bottom-center">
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
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    BarChart: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    ChartLegend: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    Statistic: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    StatusBadge: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    Spacing: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    CmHeader: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
        </ComponentThumbnail>
    ),
    CardLayout: (href) => (
        <ComponentThumbnail href={href} scale="0.9">
            No thumbnail yet.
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
            <Tabs label="Label for tab group">
                <Tab id="tab-id-1" title="One">
                    Tab content
                </Tab>
                <Tab id="tab-id-2" title="Two">
                    Tab content
                </Tab>
                <Tab id="tab-id-3" title="Three">
                    Tab content
                </Tab>
            </Tabs>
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
                There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part
                that won’t let go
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


const ComponentThumbnailWrapper = ({id, href}) => {
    return <React.Fragment>{componentThumbnails[id] && componentThumbnails[id](href)}</React.Fragment>;
};

const groupBy = (key: string) => (arr) => {
    return arr.reduce((acc, curr) => {

        const keyVal = curr[key];

        const existsInObject = Boolean(acc[keyVal]);


        const result = {
            ...acc,
            [keyVal]: existsInObject ? [...acc[keyVal], curr] : [curr],

        }

        return result;
    }, {});
}

const BrowseExplorer = ({docs}) => {

    const [searchText, setSearchText] = useState('');

    // filter out child components, re map objects to label/value
    const filteredComponents = docs.filter(doc => !doc.isChildComponent).map(item => {
        const {displayName, folderName, category, keywords} = item;

        return {
            keywords,
            category,
            label: displayName,
            value: folderName,
        }
    });

    const groupByCategory = groupBy('category');

    const componentsGroupedByCategory = groupByCategory(filteredComponents);

    const componentsSearched = filteredComponents.filter(cmdsComponent => {
        const {label, keywords} = cmdsComponent;

        const lowercaseSearchTest = searchText.toLowerCase();

        const hasLabelMatch = label.toLowerCase().includes(lowercaseSearchTest);

        return (
            hasLabelMatch ||
            keywords.some((keyword) => {

                const lowercaseKeyword = keyword.toLowerCase();

                return lowercaseKeyword.includes(lowercaseSearchTest);
            })
        );

    });

    const categoriesWithContent = componentsSearched.map(item => item.category);

    const keyMap = {
        CANCEL: 'escape',
    };

    const handlers = {
        CANCEL: () => {
            setSearchText('');
        },
    };


    return (
        <div className="c-content">
            <Spacing bottomSize="small">
                <h1 className="doc-h1">Browse components</h1>
            </Spacing>
            <div
                style={{
                    position: 'sticky',
                    top: '-130px',
                    left: 0,
                    'z-index': '5',
                    background: 'rgb(250, 250, 250)',
                    'border-bottom': '1px solid #ddd',
                }}>
                <Spacing bottomSize="large" topSize="x-large">
                    <HotKeys keyMap={keyMap} handlers={handlers}>
                        <Input
                            id="browse"
                            label="Browse components"
                            placeholder="Search components..."
                            icon={<SearchIcon size="16" />}
                            hideLabel={true}
                            value={searchText}
                            onChange={(event) => {
                                const {currentTarget} = event;
                                const {value} = currentTarget;

                                setSearchText(value);
                            }}
                        />
                    </HotKeys>
                </Spacing>
            </div>
            <div>
                <Spacing insideVerticalSize="large">
                    {Object.keys(componentsGroupedByCategory)
                        .sort((a, b) => {
                            const orderA = categoryNameMap[a].order;
                            const orderB = categoryNameMap[b].order;
                            return orderA > orderB ? 1 : -1;
                        })
                        .filter((item) => {
                            return categoriesWithContent.includes(item);
                        })
                        .map((categoryName) => {
                            return (
                                <React.Fragment>
                                    <div style={{width: '100%'}}>
                                        <Spacing bottomSize="base">
                                            <h2 style={{'font-size': '24px'}}>{categoryNameMap[categoryName].label}</h2>
                                            <p>{categoryNameMap[categoryName].description}</p>
                                        </Spacing>
                                    </div>
                                    <Spacing bottomSize="large">
                                        <div
                                            style={{
                                                display: 'grid',
                                                'grid-template-columns': '1fr 1fr 1fr 1fr',
                                                'grid-gap': '1rem',
                                            }}>
                                            {filteredComponents
                                                .filter((cmdsComponent) => cmdsComponent.category === categoryName)
                                                .filter((cmdsComponent) => {
                                                    const {label, keywords} = cmdsComponent;

                                                    const lowercaseSearchTest = searchText.toLowerCase();

                                                    const hasLabelMatch = label
                                                        .toLowerCase()
                                                        .includes(lowercaseSearchTest);

                                                    return (
                                                        hasLabelMatch ||
                                                        keywords.some((keyword) => {
                                                            const lowercaseKeyword = keyword.toLowerCase();

                                                            return lowercaseKeyword.includes(lowercaseSearchTest);
                                                        })
                                                    );
                                                })
                                                .map((cmdsComponent) => {
                                                    return (
                                                        <div style={{width: '100%'}}>
                                                            <ComponentThumbnailWrapper
                                                                href={cmdsComponent.value}
                                                                id={cmdsComponent.label}
                                                            />
                                                            <Spacing topSize="tiny">
                                                                <p style={{'font-size': '14px'}}>
                                                                    {cmdsComponent.label}
                                                                </p>
                                                            </Spacing>
                                                        </div>
                                                    );
                                                })}
                                        </div>
                                    </Spacing>
                                </React.Fragment>
                            );
                        })}
                </Spacing>
            </div>
        </div>
    );
}

export {BrowseExplorer};

/**
 * {filteredComponents.map(cmdsComponent => {
                    return (
                        <div>
                            <div style={{width: '250px', height: '200px', border: '1px solid #ddd', background: '#fff'}}>

                            </div>
                            <Spacing topSize="tiny">
                                <p style={{ 'font-size': '14px' }}>
                                    {cmdsComponent.label}
                                </p>
                            </Spacing>

                        </div>
                    )
                })}
 */

/**
 * <Typeahead
                    id="Long"
                    label="Long typeahead"
                    hideLabel={true}
                    onChange={(selected) => {
                        const {value} = selected;

                        // navigate too the folder name
                        window.location.assign(`/#/${value}`);
                    }}
                    data={filteredComponents}
                    placeholder="Search components..."
                />
 */
