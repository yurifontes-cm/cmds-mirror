import React, {Component} from 'react';
import {ColorPicker} from '../src';
// import {ColorPicker} from '@cmds/colorpicker';
// import '@cmds/colorpicker/dist/component.css';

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

        this.setState({color: color});
    };

    render() {
        const {color} = this.state;

        return (
            <div>
                <h1 style={{fontSize: '30px', marginBottom: '30px', color: this.state.color}}>Color Picker</h1>
                <ColorPicker defaultColor={color} onChange={this.handleColorChange} />
            </div>
        );
    }
}

const MyWorkingComponent = () => {
    return <ColorSelectorApp />;
};

const examples = [
    {
        name: 'Colorpicker',
        component: MyWorkingComponent,
    },
];

export {examples};
