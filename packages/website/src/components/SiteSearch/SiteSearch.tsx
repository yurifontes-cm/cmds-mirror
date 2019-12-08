import React, {Component} from 'react';
import {Typeahead} from '@cmds/typeahead';

class SiteSearch extends Component {
    onSelect = selected => {
        const {docs} = this.props;
        const currentItem = docs.find(doc => doc.displayName === selected);

        const {folderName} = currentItem;

        window.location.assign(`/#/${folderName}`);
    };

    render() {
        const {docs = []} = this.props;

        const docNames = docs.map(doc => doc.displayName);

        return (
            <div>
                <Typeahead
                    className="c-site-search"
                    items={docNames}
                    label="Find a component"
                    onChange={() => {}}
                    onSelect={this.onSelect} />
            </div>
        );
    }
}

export {SiteSearch};
