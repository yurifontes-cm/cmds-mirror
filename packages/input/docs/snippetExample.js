const example = [{
    name: 'Input',
    snippet: `
    <Input
        value={inputValue}
        id="full-name"
        label="Full name"      
        placeholder="Philip J. Fry" 
        description="Supplying all given names is optional"
        onChange={(event) => {
            const {currentTarget} = event;
    
            const {value} = currentTarget;
    
            setInputValue(value);
        }}   
    />`
}];

module.exports = example;