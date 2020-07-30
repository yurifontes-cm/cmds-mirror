import React, {Component} from 'react';
import {ColorPicker} from '@cmds/colorpicker';

class ColorpickerExample extends Component<any, any> {
    constructor(props: any) {
        super(props);

        this.state = {
            color: '#bada55',
        };
    }

    handleColorChange = (color: any) => {
        this.setState({color});
    };

    render() {
        const {color} = this.state;

        return (
            <ColorPicker
                defaultColor={color}
                onChange={this.handleColorChange}
                label="Colorpicker preview"
                id="preview"
            />
        );
    }
}

const ColorpickerPreview = () => <ColorpickerExample />;

export {ColorpickerPreview};
