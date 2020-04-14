import React, {useState, PureComponent} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {Codeblock} from '@cmds/codeblock';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Table, Th, Td} from '@cmds/table';
import {
    AddIcon,
    ArrowDownIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    HorizontalArrowIcon,
    InfoIcon,
    ListIcon,
    OverflowIcon,
    RemoveIcon,
    ResetIcon,
    SearchIcon,
    StarIcon,
    StepsIcon,
    TickIcon,
    ThumbnailIcon,
} from '@cmds/icon';

class StepsIconDoc extends PureComponent {
    render() {
        return (
            <Spacing between="base">
                <h3 className="doc-h3">Steps icon</h3>
                <p>Indicates the step number with inactive status.</p>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h cmds-grid--v-center">
                    <div className="cmds-grid__item">
                        <div style={{color: '#70a438', display: 'flex'}}>
                            <StepsIcon step={1} isActive={true} />
                        </div>
                    </div>
                    <div className="cmds-grid__item">
                        <div style={{color: '#70a438', display: 'flex'}}>
                            <StepsIcon step={2} />
                        </div>
                    </div>
                </div>
                <Codeblock>
                    {`import React from 'react';
import {StepsIcon} from '@cmds/icon';

<div>
    <div style={{color: '#70a438'}}>
        <div>
            <StepsIcon step={1} isActive={true} />
            <StepsIcon step={2} />
        </div>
    </div>
</div>`}
                </Codeblock>
            </Spacing>
        );
    }
}

class TickIconDoc extends PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleActive = () => {
        this.setState((state) => ({isActive: !state.isActive}));
    };

    render() {
        return (
            <Spacing between="base">
                <h3 className="doc-h3">Animated tick icon</h3>
                <p>Click the “Toggle” button to toggle the animated tick icon next to the Button.</p>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h cmds-grid--v-center">
                    <div className="cmds-grid__item">
                        <Button onClick={this.toggleActive}>Toggle</Button>
                    </div>
                    <div className="cmds-grid__item">
                        <div style={{color: '#70a438', display: 'flex'}}>
                            <TickIcon isActive={this.state.isActive} size="32" />
                        </div>
                    </div>
                </div>
                <Codeblock>
                    {`import React from 'react';
import {Button} from '@cmds/button';
import {TickIcon} from '@cmds/icon';

<div>
    <div style={{color: '#70a438'}}>
        <TickIcon isActive={this.state.isActive} size="32" />
        <div>
            <Button onClick={this.toggleActive}>Activate</Button>
        </div>
    </div>
</div>`}
                </Codeblock>
            </Spacing>
        );
    }
}

const IconVarieties = () => (
    <React.Fragment>
        <Spacing between="medium">
            <h3 className="doc-h3">Icon purposes</h3>
            <div className="c-props-table">
                <Table>
                    <thead>
                        <Th textAlign="left" width="15%">
                            Icon
                        </Th>
                        <Th textAlign="left">Name</Th>
                        <Th textAlign="left" width="55%">
                            Purpose
                        </Th>
                    </thead>
                    <tbody>
                        <tr>
                            <Th scope="rowgroup" className="c-props-table__group-heading" colspan="3" textAlign="left">
                                For use in <a href="/#/button/">Button</a> or <a href="/#/input/">Input</a>
                            </Th>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <CaretIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">CaretIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Used on a button to indicate that more content can be seen.</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <CloseIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">CloseIcon</code>
                            </Td>
                            <Td verticalAlign="middle">
                                Used on a button to close <a href="/#/modal/">Modals</a> or dismiss feedback indicators such
                                as <a href="/#/banner/">Banner</a> and <a href="/#/toast/">Toast</a>.
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <DownloadIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">DownloadIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Used on a button for an action to download a file or document.</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <OverflowIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">OverflowIcon</code>
                            </Td>
                            <Td verticalAlign="middle">
                                Used on a button to indicate overflowing content such as in{' '}
                                <a href="/#/overflow-menu/">Overflow menu</a>.
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <SearchIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">SearchIcon</code>
                            </Td>
                            <Td verticalAlign="middle">
                                Used in Input to indicate that it is for the purpose of search. Can also be used in a
                                Button.
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <StarIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">StarIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Used in a Button for purpose of starring/favouriting an item.</Td>
                        </tr>
                    </tbody>
                    <tbody>
                        <tr>
                            <Th scope="rowgroup" className="c-props-table__group-heading" colspan="3" textAlign="left">
                                Feedback and visual indicators
                            </Th>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <ArrowDownIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">ArrowDownIcon</code>
                            </Td>
                            <Td verticalAlign="middle">
                                Visual indicator that more content can be seen but is currently hidden.
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <HorizontalArrowIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">HorizontalArrowIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Indicates moving backwards, or forwards if using the prop <code>direction="right"</code>.</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <CheckIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">CheckIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Visual indicator that a process or action has been successful.</Td>
                        </tr>
                    </tbody>
                    <tbody>
                        <tr>
                            <Th scope="rowgroup" className="c-props-table__group-heading" colspan="3" textAlign="left">
                                <a href="/#/banner/">Banner</a> icons
                            </Th>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <CautionIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">CautionIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Indicates that something needs attention or action.</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <CloseCircleIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">CloseCircleIcon</code>
                            </Td>
                            <Td verticalAlign="middle">
                                Indicates that something has gone wrong and needs attention or action.
                            </Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <InfoIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">InfoIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Indicates general information.</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <TickIcon isActive={true} size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">TickIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Indicates that something is complete.</Td>
                        </tr>
                    </tbody>
                    <tbody>
                        <tr>
                            <Th scope="rowgroup" className="c-props-table__group-heading" colspan="3" textAlign="left">
                                Campaign organization
                            </Th>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <ListIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">ListIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Visual indicator for displaying data in list view.</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <ThumbnailIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">ThumbnailIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Visual indicator for displaying data in thumbnail view.</Td>
                        </tr>
                    </tbody>
                    <tbody>
                        <tr>
                            <Th scope="rowgroup" className="c-props-table__group-heading" colspan="3" textAlign="left">
                                Map controls
                            </Th>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <AddIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">AddIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Control to zoom in.</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <ResetIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">ResetIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Control to reset zoom setting.</Td>
                        </tr>
                        <tr>
                            <Td verticalAlign="middle">
                                <RemoveIcon size="32" className="cmds-g-block" />
                            </Td>
                            <Td verticalAlign="middle">
                                <code className="c-props__name">RemoveIcon</code>
                            </Td>
                            <Td verticalAlign="middle">Control to zoom out.</Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        </Spacing>
    </React.Fragment>
);

interface ComponentProps {
    [key: string]: any;
}

const IconExamplePreview = ({componentProps}: ComponentProps) => {
    const {iconName} = componentProps;

    const icons = {
        AddIcon,
        ArrowDownIcon,
        CaretIcon,
        CautionIcon,
        CheckIcon,
        CloseCircleIcon,
        CloseIcon,
        DownloadIcon,
        HorizontalArrowIcon,
        InfoIcon,
        ListIcon,
        OverflowIcon,
        RemoveIcon,
        ResetIcon,
        SearchIcon,
        StarIcon,
        StepsIcon,
        TickIcon,
        ThumbnailIcon,
    }

    return (
        <React.Fragment>
            {React.createElement(icons[iconName], {
                ...componentProps
            })}
        </React.Fragment>
    );
}

interface IconStateProps {
    iconName: string;
}

const IconExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {iconName} = stateProps as IconStateProps;

    const bridgingStateProps = {
        ...stateProps,
        iconName,
    };

    const codeSampleConfig = {
        componentName: iconName,
        children: ``,
        wrapper: `import {` + iconName + `} from '@cmds/icon';

const IconExample = () => { // your app or wrapper component`,
        implicitProperties: {
            iconName,
        },
        conditionalProperties: {
            iconName: {
                ['StarIcon']: {
                    isActive: true
                },
                ['TickIcon']: {
                    isActive: true
                },
                ['StepsIcon']: {
                    step: 2,
                    status: 'active',
                }
            }
        },
        properties: {
            iconName: {
                type: 'string',
                disabledBy: {},
            },
            size: {
                type: 'string',
                disabledBy: {
                    iconName: ['StepsIcon'],
                },
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="icon"
                defaultProps={
                    {
                        size: 'base',
                        iconName: 'InfoIcon',
                        isActive: true,
                        step: 2,
                    }
                }
                attributesData={
                    {
                        'Icon': [
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'CaretIcon',
                                displayName: 'CaretIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'CloseIcon',
                                displayName: 'CloseIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'DownloadIcon',
                                displayName: 'DownloadIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'OverflowIcon',
                                displayName: 'OverflowIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'SearchIcon',
                                displayName: 'SearchIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'StarIcon',
                                displayName: 'StarIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'ArrowDownIcon',
                                displayName: 'ArrowDownIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'HorizontalArrowIcon',
                                displayName: 'HorizontalArrowIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'CheckIcon',
                                displayName: 'CheckIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'CautionIcon',
                                displayName: 'CautionIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'CloseCircleIcon',
                                displayName: 'CloseCircleIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'InfoIcon',
                                displayName: 'InfoIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'TickIcon',
                                displayName: 'TickIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'ListIcon',
                                displayName: 'ListIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'ThumbnailIcon',
                                displayName: 'ThumbnailIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'AddIcon',
                                displayName: 'AddIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'ResetIcon',
                                displayName: 'ResetIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'RemoveIcon',
                                displayName: 'RemoveIcon',
                            },
                            {
                                type: 'select',
                                propName: 'iconName',
                                value: 'StepsIcon',
                                displayName: 'StepsIcon',
                            },
                        ],
                        'Size': [
                            {
                                type: 'select',
                                propName: 'size',
                                value: 'tiny',
                                displayName: 'Tiny',
                            },
                            {
                                type: 'select',
                                propName: 'size',
                                value: 'small',
                                displayName: 'Small',
                            },
                            {
                                type: 'select',
                                propName: 'size',
                                value: 'base',
                                displayName: 'Base ',
                            },
                            {
                                type: 'select',
                                propName: 'size',
                                value: 'medium',
                                displayName: 'Medium',
                            },
                            {
                                type: 'select',
                                propName: 'size',
                                value: 'x-large',
                                displayName: 'X-Large',
                            },
                        ],
                    }
                }
                component={(componentProps) => <IconExamplePreview {...componentProps} />}
                code={codeSample}
        />
                <IconVarieties />
                <TickIconDoc />
                <StepsIconDoc />
        </React.Fragment>
    );
}

export {IconExamples};
