import React, {PureComponent} from 'react';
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
            <React.Fragment>
                <Spacing insideVerticalSize="base">
                    <Spacing childrenSize="base">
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
                </Spacing>
            </React.Fragment>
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
            <React.Fragment>
                <Spacing insideVerticalSize="base">
                    <Spacing childrenSize="base">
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
                </Spacing>
            </React.Fragment>
        );
    }
}

const IconVarieties = () => (
    <React.Fragment>
        <Spacing childrenSize="medium">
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
            <Codeblock>
                {`import React from 'react';
import {
    AddIcon,
    ArrowRightIcon,
    ArrowDownIcon,
    CaretIcon,
    CautionIcon,
    CheckIcon,
    CloseCircleIcon,
    CloseIcon,
    DownloadIcon,
    InfoIcon,
    ListIcon,
    OverflowIcon,
    RemoveIcon,
    SearchIcon,
    StarIcon,
    StepsIcon,
    TickIcon,
    ThumbnailIcon
} from '@cmds/icon';

<AddIcon size="32" />
<ArrowDownIcon size="32" />
<ArrowRightIcon size="32" />
<CaretIcon size="32" />
<CautionIcon size="32" />
<CheckIcon size="32" />
<CloseCircleIcon size="32" />
<CloseIcon size="32" />
<DownloadIcon size="32" />
<InfoIcon size="32" />
<ListIcon size="32" />
<OverflowIcon size="32" />
<RemoveIcon size="32" />
<SearchIcon size="32" />
<StarIcon size="32" />
<StepsIcon step={2} status={true} />
<TickIcon isActive={true} size="32" />
<ThumbnailIcon size="32" />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

const IconSizing = () => (
    <React.Fragment>
        <h3 className="doc-h3">Icon size</h3>
        <div className="cmds-grid">
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="8" />
                </div>
                <p className="doc-small-text">8</p>
            </div>
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="16" />
                </div>
                <p className="doc-small-text">16</p>
            </div>
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="24" />
                </div>
                <p className="doc-small-text">24</p>
            </div>
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="32" />
                </div>
                <p className="doc-small-text">32</p>
            </div>
            <div className="cmds-grid-3" style={{textAlign: 'center'}}>
                <div style={{alignItems: 'center', display: 'flex', justifyContent: 'center', minHeight: '5rem'}}>
                    <CloseCircleIcon size="64" />
                </div>
                <p className="doc-small-text">64</p>
            </div>
        </div>
        <Codeblock>
            {`<CloseCircleIcon size="8" />
<CloseCircleIcon size="16" />
<CloseCircleIcon size="24" />
<CloseCircleIcon size="32" />
<CloseCircleIcon size="64" />`}
        </Codeblock>
    </React.Fragment>
);

const IconExamples = () => (
    <React.Fragment>
        <IconVarieties />
        <IconSizing />
        <TickIconDoc />
        <StepsIconDoc />
    </React.Fragment>
);

export {IconExamples};
