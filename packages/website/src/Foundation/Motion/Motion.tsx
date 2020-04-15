import React, {PureComponent} from 'react';
import {Feedback} from '~components/Feedback';
import {Codeblock} from '@cmds/codeblock';
import {Spacing} from '@cmds/spacing';
import './Motion.scss';

class Motion extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Motion | CMDS Website';
    }

    render() {
        return (
            <div className="c-content">
                <Spacing below="xx-large">
                    <Spacing between="base">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Motion</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Motion" />
                            </div>
                        </div>
                        <p className="doc-shortdesc">
                            CMDS uses a number of preset timings and easings for motion.
                            Motion should support UI and guide the user through their experience, and it
                            should be subtle and reflect movements in the physical world.
                        </p>
                    </Spacing>
                </Spacing>
                <h2 className="doc-h2">Timing</h2>
                <Codeblock>
                    {`$cmds-g-transition-base: 0.4s;
$cmds-g-transition-fast: 0.3s;
$cmds-g-transition-instant: 0.2s;
$cmds-g-transition-slow: 0.6s;`}
                </Codeblock>

                <h2 className="doc-h2">Easing</h2>
                <Codeblock>
                    {`$cmds-g-transition-ease: cubic-bezier(0.17, 0.67, 0.83, 0.67);
$cmds-g-transition-ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);
$cmds-g-transition-ease-out: cubic-bezier(0, 0, 0.58, 1);
$cmds-g-transition-ease-in: cubic-bezier(0.42, 0, 1, 1);
$cmds-g-transition-linear: cubic-bezier(0, 0, 1, 1);`}
                </Codeblock>
                <div>
                    <h2 className="doc-h2">Animation</h2>
                    <p>
                        Animation duration should be relatively quick and should feel responsive.
                        The examples on this page repeat after a short delay,
                        and can be paused by hovering over the element.
                    </p>
                    <h3 className="doc-h3">Slight fade</h3>
                    <Codeblock>
                        {'animation: cmds-slightfade $cmds-g-transition-slow;'}
                    </Codeblock>
                </div>
                <div>
                    <div className="doc-c-example">
                        <div>
                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small">
                                <div className="cmds-grid__item">
                                    <div className="c-motion__circle" />
                                </div>
                                <div className="cmds-grid__item">
                                    <div className="c-motion__circle c-motion__circle--alt" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="doc-h3">Scale horizontally</h3>
                    <Codeblock>
                        {'animation: cmds-scale-x $cmds-g-transition-base;'}
                    </Codeblock>
                </div>
                <div className="cmds-spacing--outer-4x-large">
                    <div className="doc-c-example">
                        <div>
                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small">
                                <div className="cmds-grid__item">
                                    <div className="c-motion__box" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export {Motion};
