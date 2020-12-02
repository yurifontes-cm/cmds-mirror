import React, {useState, Component} from 'react';
import {ColorPicker} from '../src';
import {ColorPickerDemo} from '../src';

class ColorSelectorApp extends Component {
    constructor(props) {
        super(props);

        this.state = {
            color: '#cc0000',
        };
    }

    componentDidMount() {
        this.setState({color: '#28c941'});
    }

    handleColorChange = (color) => {
        console.log(color);

        this.setState({color});
    };

    render() {
        const {color} = this.state;

        return (
            <div>
                <h1 style={{fontSize: '30px', marginBottom: '30px', color: this.state.color}}>Color Picker</h1>
                <ColorPicker defaultColor={color} onChange={this.handleColorChange} hideLabel={true} />
            </div>
        );
    }
}

const ColorpickerLabel = () => {
    const [color, setColor] = useState('#cc0000');

    const handleColorChange = (color) => {
        console.log(color);

        setColor(color);
    };

    return <ColorPicker defaultColor={color} onChange={handleColorChange} label="Form color" id="form-color" />;
};

const ColorpickerManual = () => {
    const [color, setColor] = useState('#cc0000');

    const [isPickerActive, setPickerActive] = useState(true);

    const handleColorChange = (colorstring) => {
        console.log(colorstring);

        setColor(colorstring);
    };

    return (<ColorPicker
        defaultColor={color}
        onInputClick={() => {
            setPickerActive(true);
        }}
        onClose={() => {
            setPickerActive(false);
        }}
        isColorpickerControlledOpen={isPickerActive}
        onChange={handleColorChange}
        label="Form color"
        id="form-color"
    />);
};

const MyWorkingComponent = () => {
    return <ColorSelectorApp />;
};


const controls = [
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Label',
                id: 'label',
            },
            {
                name: 'Manual control',
                id: 'isManual',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        label: true,
        isManual: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const [isPickerActive, setPickerActive] = useState(true);
    
    return (<div>
                                <ColorPicker
                                    label="Favorite color"
                                    hideLabel={!exampleState.label}
                                    defaultColor="#cc0000"
                                    id="example"
                                    onInputClick={() => {
                                        setPickerActive(true);
                                    }}
                                    onClose={() => {
                                        setPickerActive(false);
                                    }}
                                    isColorpickerControlledOpen={exampleState.isManual ? isPickerActive : undefined}
                                    onChange={(color) => {
                                        console.log('chosen color', color);
                                    }}
                                />
                            </div>);
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    {
        name: 'Colorpicker',
        component: MyWorkingComponent,
    },
    {
        name: 'Colorpicker Label',
        component: ColorpickerLabel,
    },
    {
        name: 'Colorpicker',
        category: 'Manual open',
        component: ColorpickerManual,
    },
    {
        name: 'Demo box',
        component: ColorPickerDemo,
    },
];

export {examples};
