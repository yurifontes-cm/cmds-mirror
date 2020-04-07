import React, {PureComponent} from 'react';
import {ColorPalette} from './ColorPalette';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
import {Table, Th, Td} from '@cmds/table';
import './Color.scss';
import copy from 'clipboard-copy';
import {color as variableColours, globalTokens} from '@cmds/css-internal';

const legacyColours = variableColours.filter((colourSet) => {
    return colourSet.category === 'legacy';
});

const colours = legacyColours.reduce((colourSet, colourMeta) => {
    const {groupName: key} = colourMeta;

    const keyExists = Boolean(colourSet[key]);

    return {
        ...colourSet,
        [key]: [...(keyExists ? [...colourSet[key], colourMeta] : [colourMeta])],
    };
}, {});

const colorTokenCategories = ['Text', 'Background', 'Border'];

const colorTokens = globalTokens.filter((token) => {
    return !token.hidden && colorTokenCategories.includes(token.category);
});

 const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {

        const {currentTarget} = event;

        const targetText = currentTarget.textContent;

        copy(targetText);
}

const colorTokensByCategory = colorTokens.reduce((tokenGroups, token) => {

    const {category} = token;

    const tokenGroupExistingCategory = tokenGroups[category];

    const appendedToken = tokenGroupExistingCategory ? [...tokenGroupExistingCategory, token] : [token];

    return {
        ...tokenGroups,
        [category]: appendedToken,
    }
}, {});

class Color extends PureComponent {
    render() {
        return (
            <div className="c-content">
                <Spacing below="xx-large">
                    <Spacing between="base">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Color</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Color" />
                            </div>
                        </div>
                        <Banner appearance="info" heading="This page reflects current CMDS color documentation">
                            <p>
                                <Button id="future-colors" appearance="link" href="/#/color-envelope">
                                    Visit Envelope (future) Color documentation
                                </Button>
                            </p>
                        </Banner>
                        <p className="doc-shortdesc">
                            This color palette uses a numbering system where lower numbers represent lighter shades and
                            higher numbers represent darker shades.
                        </p>
                    </Spacing>
                </Spacing>
                <div className="doc-description">
                    <h2 className="doc-h2">Accessibility - Contrast Ratio</h2>
                    <p>
                        <strong>
                            <a
                                href="https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-contrast.html#larger-scaledef"
                                target="_blank">
                                WCAG 2.0
                            </a>{' '}
                            level AA
                        </strong>{' '}
                        requires a contrast ratio of at least <em>4.5:1</em> for normal text and <em>3:1</em> for large
                        text.
                    </p>
                    <p>
                        <strong>Level AAA</strong> requires a contrast ratio of at least <em>7:1</em> for normal text
                        and <em>4.5:1</em> for large text.
                    </p>
                    <p>
                        Large text is defined as 14 point (typically 18.66px) and bold or larger, or 18 point (typically
                        24px) or larger.
                    </p>
                    <p>
                        To switch the color between the background and foreground, click on the color area for each
                        color palette.
                    </p>
                </div>
                <Spacing>
                    <h2 className="doc-h2">Colors by purpose</h2>
                    <Spacing between="base">
                    {Object.keys(colorTokensByCategory).map((tokenCategory) => {
                        return (
                            <div>
                                <Spacing bottom="small">
                                    <h3 style={{fontSize: '24px'}}>{tokenCategory}</h3>
                                </Spacing>
                            
                            <Table id="color-purpose-table">
                                <thead>
                                    <Th width="75px" textAlign="left">Color</Th>
                                    <Th textAlign="left">Purpose</Th>
                                    <Th textAlign="left">Variable</Th>
                                    <Th textAlign="left">Hex</Th>
                                </thead>
                                <tbody>
                                {colorTokensByCategory[tokenCategory].map((token) => {
                                    return (
                                            <tr>
                                                <Td>
                                                    <div className="c-props-table__swatch" style={{width: '32px', height: '32px', backgroundColor: token.actualvalue}}>

                                                    </div>
                                                    
                                                </Td>
                                                <Td verticalAlign="middle">{token.description}</Td>
                                                
                                                <Td verticalAlign="middle">
                                                    <button onClick={copyCode}>{token.id}</button>
                                                </Td>
                                                <Td verticalAlign="middle">
                                                    {token.actualvalue}
                                                </Td>
                                                
                                            </tr>
                                        )})}
                                </tbody>
                            </Table>
                            </div>
                        )
                    })}
                    </Spacing>


                   

                </Spacing>
                <Spacing below="large">
                    {Object.keys(colours).map((colour) => {
                        return (
                            <React.Fragment>
                                <h2 className="doc-h3">{colour}</h2>
                                <ul className="c-color">
                                    {colours[colour].map((colorVal) => {
                                        return (
                                            <ColorPalette
                                                colorVal={{
                                                    hex: colorVal.value.slice(1),
                                                    name: colorVal.id,
                                                }}
                                            />
                                        );
                                    })}
                                </ul>
                            </React.Fragment>
                        );
                    })}
                </Spacing>
            </div>
        );
    }
}

export {Color};
