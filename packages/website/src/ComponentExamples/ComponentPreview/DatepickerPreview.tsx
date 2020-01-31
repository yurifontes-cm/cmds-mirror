import React, {Component} from 'react';
import {Datepicker} from '@cmds/datepicker';

class DatepickerExample extends Component {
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
            <Datepicker
                defaultColor={color}
                onChange={this.handleColorChange}
                label="Datepicker preview"
                id="preview"
            />
        );
    }
}

const DatepickerPreview = () => <DatepickerExample />;

export {DatepickerPreview};
