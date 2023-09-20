const example = [{
    name: 'CalendarPicker',
    snippet: `
    <CalendarPicker
        id="example"
        numberOfMonths="one"
        date={{
            day: 2,
            month: 2,
            year: 2023,
        }}
        type="single-date"
        onSelectDate={({day, month, year}) => {
            setSingleDate({day, month, year});
        }}
    />`
}] 

module.exports = example;