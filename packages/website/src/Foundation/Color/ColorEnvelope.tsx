import React, {PureComponent} from 'react';
import {ColorPalette} from './ColorPalette';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
import {variableColours} from '../Variables/variableColours';
import './Color.scss';

const envelopeColours = variableColours.filter(colourSet => {
    return colourSet.category !== 'legacy';
});

const colours = envelopeColours.reduce((colourSet, colourMeta) => {

    const {groupName: key} = colourMeta;

    const keyExists = Boolean(colourSet[key]);

    return {
        ...colourSet,
        [key]: [
            ...(keyExists ? [...colourSet[key], colourMeta] : [colourMeta]),
        ],
    }
}, {});


class ColorEnvelope extends PureComponent {
    
    render() {
        return (
            <div className="c-content">
                <Spacing outsideSize="xx-large">
                    <Spacing childrenSize="base">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Envelope Colors</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Color-Envelope" />
                            </div>
                        </div>
                        <Banner
                            appearance="info"
                            heading="This page reflects Envelope (future) color documentation"
                        >
                            <p>
                                <Button
                                    appearance="link"
                                    href="/#/color"
                                >Visit current Color documentation</Button>
                            </p>
                        </Banner>
                        <p className="doc-shortdesc">The color palette is organised into two groups, primary and secondary. Each color is provided with a variable, color codes in various formats and contrast ratio indicating if it passes WCAG.</p>
                    </Spacing>
                </Spacing>

                <div className="doc-description">
                    <p>By clicking on the color section, it changes the background color allowing you to see the font color on both black and white background.</p>
                    <p>Please make sure that the color you choose passes the WCAG depending on the black or white background.</p>

                    <h2 className="doc-h2">Accessibility - Contrast Ratio</h2>
                    <p>
                        <strong>
                            <a
                                href="https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-contrast.html#larger-scaledef"
                                target="_blank"
                            >
                                WCAG 2.0
                            </a>{' '}
                            level AA
                        </strong>{' '}
                        requires a contrast ratio of at least <em>4.5:1</em> for normal text and <em>3:1</em> for large text.
                    </p>
                    <p>
                        <strong>Level AAA</strong> requires a contrast ratio of at least <em>7:1</em> for normal text and <em>4.5:1</em> for
                        large text.
                    </p>
                    <p>Large text is defined as 14 point (typically 18.66px) and bold or larger, or 18 point (typically 24px) or larger.</p>
                    <p>To switch the color between the background and foreground, click on the color area for each color palette.</p>
                </div>

                <Spacing outsideSize="large">
               
                    {Object.keys(colours).map(colour => {
                        return (<React.Fragment>
                        <h2 className="doc-h2">{colour}</h2>
                            <ul className="c-color">
                                
                            {colours[colour].map(colorVal => {
                                    return (<ColorPalette colorVal={{
                                        hex: colorVal.value.slice(1),
                                        name: colorVal.id,

                                    }} />)
                                })}
                            </ul>
                        </React.Fragment>)
                    })}
                </Spacing>
            </div>
        );
    }
}

export {ColorEnvelope};
