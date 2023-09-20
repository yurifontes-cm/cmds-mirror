const example = [{
    name: 'Checkbox',
    snippet: `
    <Checkbox
        checked={checkedItems.includes('1')}
        name="choice-examples"
        id="example-choice1"
        onChange={(event) => {
            onToggleCheckbox('1');
        }}
        label="UI Services"
    />`
}];

module.exports = example;