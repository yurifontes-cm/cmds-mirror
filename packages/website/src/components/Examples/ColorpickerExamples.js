import React, {Component} from 'react';
import {ColorPicker} from '@cmds/colorpicker';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

class ColorSelectorApp extends Component {
    constructor(props) {
        super(props);

        this.state = {
            color: '#7856ff',
        };
    }

    handleColorChange = (color) => {
        this.setState({color: color});
    };

    render() {
        const {color} = this.state;

        return (
            <div>
                <div
                    style={{
                        backgroundColor: this.state.color,
                        borderRadius: '50%',
                        height: '5rem',
                        marginBottom: '2rem',
                        width: '5rem',
                    }}
                />
                <ColorPicker defaultColor={color} onChange={this.handleColorChange} />
            </div>
        );
    }
}

class ColorSelectorLabelApp extends Component {
    constructor(props) {
        super(props);

        this.state = {
            color: '#cc0000',
        };
    }

    handleColorChange = (color) => {
        this.setState({color: color});
    };

    render() {
        const {color} = this.state;

        return (
            <div>
                <div
                    style={{
                        backgroundColor: this.state.color,
                        borderRadius: '50%',
                        height: '5rem',
                        marginBottom: '2rem',
                        width: '5rem',
                    }}
                />
                <ColorPicker
                    defaultColor={color}
                    onChange={this.handleColorChange}
                    labelText="Example"
                    labelId="example"
                />
            </div>
        );
    }
}

const ColorpickerExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <p>Select a color from the Colorpicker to modify the color of the circle.</p>
            <div>
                <ColorSelectorApp />
            </div>
            <p>
                Pass a <code>defaultColor</code> and use your own <code>onChange</code> function to set the color. For
                example:
            </p>
            <CodeBlock>
                {`class ColorSelectorApp extends Component {
    constructor(props) {
        super(props);

        this.state = {
            color: '#7856ff',
        };
    }

    handleColorChange = (color) => {
        this.setState({color: color});
    };

    render() {
        const {color} = this.state;

        return (
            <div>
                <div style={{backgroundColor: this.state.color, borderRadius: '50%', height: '5rem', marginBottom: '2rem', width: '5rem'}} />
                <ColorPicker defaultColor={color} onChange={this.handleColorChange} />
            </div>
        );
    }
}`}
            </CodeBlock>
        </Spacing>

        <Spacing childrenSize="base">
            <h3 className="doc-h3">With label</h3>
            <p>Select a color from the Colorpicker to modify the color of the circle.</p>
            <div>
                <ColorSelectorLabelApp />
            </div>
            <p>
                Pass a <code>defaultColor</code> and use your own <code>onChange</code> function to set the color. For
                example:
            </p>
            <CodeBlock>
                {`class ColorSelectorLabelApp extends Component {
    constructor(props) {
        super(props);

        this.state = {
            color: '#cc0000',
        };
    }

    handleColorChange = (color) => {
        this.setState({color: color});
    };

    render() {
        const {color} = this.state;

        return (
            <div>
                <div style={{backgroundColor: this.state.color, borderRadius: '50%', height: '5rem', marginBottom: '2rem', width: '5rem'}} />
                <ColorPicker defaultColor={color} onChange={this.handleColorChange} labelText="Example" labelId="example" />
            </div>
        );
    }
}`}
            </CodeBlock>
        </Spacing>
    </React.Fragment>
);

export {ColorpickerExamples};
