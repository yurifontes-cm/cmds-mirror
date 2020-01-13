import React, {PureComponent} from 'react';
import {Feedback} from '~components/Feedback';
import {Table, Th, Td} from '@cmds/table';
import {Spacing} from '@cmds/spacing';

import {variableAnimationEasing} from './variableAnimationEasing';
import {variableAnimationTiming} from './variableAnimationTiming';
import {variableColours} from './variableColours';
import {variableFont} from './variableFont';
import {variableFontSize} from './variableFontSize';
import {variableFontWeight} from './variableFontWeight';
import {variableLayering} from './variableLayering';
import {variableLegacyFontSize} from './variableLegacyFontSize';
import {variableLegacyFontWeight} from './variableLegacyFontWeight';
import {variableSpacing} from './variableSpacing';

import {variableOpacity} from './variableOpacity';
import {VariableRowColor} from './VariableRowColor';
import {VariableRow} from './VariableRow';
import {VariableHeading} from './VariableHeading';

class Variables extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="c-content">
                <Spacing outsideSize="xx-large">
                    <Spacing childrenSize="base">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Variables</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Variables" />
                            </div>
                        </div>
                        <p className="doc-shortdesc">The following table contains all of the variables in CMDS along with their corresponding value.</p>
                    </Spacing>
                </Spacing>
                <div className="c-section">
                    <Spacing insideVerticalSize="large">
                        <div className="c-props-table">
                            <Table id="variables" hasBorderBottom={true}>
                                <thead>
                                    <Th width="70%" textAlign="left">Variable</Th>
                                    <Th textAlign="left">Value</Th>
                                </thead>
                                <tbody>
                                    <VariableHeading title="Primary colors" />
                                    {variableColours.filter(({category}) => category === 'primary').map(({id, value}) => (
                                        <VariableRowColor key={id} variableId={id} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title="Secondary colors" />
                                    {variableColours.filter(({category}) => category === 'secondary').map(({id, value}) => (
                                        <VariableRowColor key={id} variableId={id} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title="Legacy colors" isLegacy={true} />
                                    {variableColours.filter(({category}) => category === 'legacy').map(({id, value}) => (
                                        <VariableRowColor key={id} variableId={id} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title={<React.Fragment>Spacing (use with <code>rem($value)</code>)</React.Fragment>} />
                                    {variableSpacing.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title="Font stacks" />
                                    {variableFont.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title={<React.Fragment>Font size (use with <code>rem($value)</code>)</React.Fragment>} />
                                    {variableFontSize.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                    
                                </tbody>
                                <tbody>
                                    <VariableHeading title="Font weight" />
                                    {variableFontWeight.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title="Legacy font weight" isLegacy={true} />
                                    {variableLegacyFontWeight.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title={<React.Fragment>Legacy font size (use with <code>rem($value)</code>)</React.Fragment>} isLegacy={true} />
                                    {variableLegacyFontSize.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title={<React.Fragment>Layering (see <a href="/#/layering/">explanations of usage</a>)</React.Fragment>} />
                                    {variableLayering.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title="Opacity" />
                                    {variableOpacity.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title="Animation timing" />
                                    {variableAnimationTiming.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                                <tbody>
                                    <VariableHeading title="Animation easing" />
                                    {variableAnimationEasing.map(({id, value, aliasId}) => (
                                        <VariableRow key={id} variableId={id} aliasId={aliasId} value={value} />
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    </Spacing>
                </div>
            </div>
        );
    }
}

export {Variables};
