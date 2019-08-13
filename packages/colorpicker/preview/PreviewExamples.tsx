import React, {Component} from 'react';
import {ColorPicker} from '../src';


class ColorSelectorApp extends Component {
  constructor(props) {
    super(props);

    this.state = {
        colors: ["#000000"], 
        selected: 0,
    };
  }

  handleColorSelect = (selected) => {
    this.setState({selected});
  };

  handleColorChange = (color) => {
    const {colors} = this.state;
    const newColors = [...colors];

    newColors[this.state.selected] = color;

    this.setState({ colors: newColors });
  };

  render() {

    const {colors, selected} = this.state;
    const selectedColor = colors[selected];

    return (<div style={{ display: "flex" }}>
        <div style={{ marginRight: "1rem", width: "500px", height: "500px", background: selectedColor }} className="output" />
        <div className="picker picker-right">
          <ColorPicker color={selectedColor} onChange={this.handleColorChange} />
        </div>
    </div>);
  }
}

const MyWorkingComponent = () => <ColorSelectorApp />;

const examples = [
    {
        name: 'Colorpicker',
        component: MyWorkingComponent
    }
];

export {examples};
