const example = [{
    name: 'Choice',
    snippet: `
    <Choice
        checked={checkedItems.includes('1')}
        name="choice-examples"
        id="example-choice1"
        onChange={(event) => {
            onToggleCheckbox('1');
        }}
        label="Established 2017"
        type="checkbox"
        appearance="panel" 
        heading="UI Services"
    />`,
}];

module.exports = example;