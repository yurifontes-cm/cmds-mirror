import React, {Component} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {ColorPicker} from '@cmds/colorpicker';

interface ColorpickerExampleWrapperProps {
    [key: string]: any;
}

interface ColorpickerExampleWrapperState {
    color: string;
}

class ColorpickerExampleWrapper extends Component<ColorpickerExampleWrapperProps, ColorpickerExampleWrapperState> {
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
        const {hasLabel, label, showTargetArea} = this.props;

        return (
            <React.Fragment>
                {showTargetArea && (
                    <div
                        style={{
                            backgroundColor: this.state.color,
                            height: '5rem',
                            marginBottom: '2rem',
                            width: '100%',
                        }}
                    />
                )}
                <ColorPicker
                    defaultColor={color}
                    onChange={this.handleColorChange}
                    id="colorpicker-example"
                    label={this.props.label}
                    hideLabel={!hasLabel}
                />
            </React.Fragment>
        );
    }
}

interface ComponentProps {
    [key: string]: any;
}

const ColorpickerExamplePreview = ({componentProps}: ComponentProps) => {
    return (
        <ColorpickerExampleWrapper {...componentProps} />
    );
}

const ColorpickerExamples = () => (
    <InteractiveExample
        id="colorpicker"
        defaultProps={
            {
                hasLabel: true,
                label: 'Background color',
            }
        }
        attributesData={
            {
                'Attributes': [
                    {
                        type: 'boolean',
                        propName: 'hasLabel',
                        value: true,
                        displayName: 'Label',
                    },
                    {
                        type: 'boolean',
                        propName: 'showTargetArea',
                        value: false,
                        displayName: 'Show target area',
                    }
                ]
            }
        }
        component={(componentProps) => <ColorpickerExamplePreview {...componentProps} />}
        code={
`// Pass a defaultColor and use your own onChange function to set the color
class ColorSelectorApp extends Component {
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
                <ColorPicker defaultColor={color} onChange={this.handleColorChange} label="Example" id="example" />
            </div>
        );
    }
}`
        }
    />
);

export {ColorpickerExamples};
