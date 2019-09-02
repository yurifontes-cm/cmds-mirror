import React, {Component} from 'react';
import {ColorPicker} from '../src';

class ColorSelectorApp extends Component {
    constructor(props) {
        super(props);

        this.state = {
            defaultColor: '#cc0000',
        };
    }

    handleColorChange = (color) => {
        console.log(color);

        this.setState({defaultColor: color});
    };

    render() {
        const {defaultColor} = this.state;

        return <ColorPicker color={defaultColor} onChange={this.handleColorChange} />;
    }
}

const MyWorkingComponent = () => <ColorSelectorApp />;

const examples = [
    {
        name: 'Colorpicker',
        component: MyWorkingComponent,
    },
];

export {examples};
