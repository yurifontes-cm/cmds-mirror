import React, {Component} from 'react';
import {ColorPicker} from '@cmds/colorpicker';

class ColorpickerExample extends Component {
    constructor(props) {
        super(props);

        this.state = {
            color: '#bada55',
        };
    }

    handleColorChange = (color) => {
        this.setState({color: color});
    };

    render() {
        const {color} = this.state;

        return (
            <ColorPicker defaultColor={color} onChange={this.handleColorChange} label="Colorpicker preview" id="preview" />
        );
    }
}

const ColorpickerPreview = () => (
    <ColorpickerExample />
);

export {ColorpickerPreview};
