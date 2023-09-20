const example = [{
    name: 'Select',
    snippet: `
    <Select 
        id="example-select"
        // selectedValue must default to '' for it to go to the placeholder
        value={selectedValue}
        label="What beverage would you like to order?"
        onChange={(event) => {
            setSelectedValue(event.currentTarget.value);
        }}>
        <option value="a">Green tea</option>
        <option value="b">Filter coffee</option>
        <option value="c">Full cream milk</option>
        <option value="d">Chocolate milk</option>
        <option value="e">Berry fruit juice</option>
        <option value="f">Vegetable juice</option>
        <option value="g">Vegan protein shake</option>
        <option value="h">Coca Cola</option>
        <option value="i">Coke No Sugar</option>
        <option value="j">Sprite</option>
        <option value="k">Tap water</option>
        <option value="l">Sparkling water</option>
    </Select>`,
}];

module.exports = example;