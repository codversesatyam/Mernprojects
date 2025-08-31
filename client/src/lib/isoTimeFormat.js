// const isoTimeFormat = (dateTime) => {
//     const date = new date(dateTime);
//     const localTime = date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
//         hour12: 'true',
//     });
//     return localTime;
// };

// export default isoTimeFormat;

const isoTimeFormat = (dateTime) => {
    const date = new Date(dateTime); // ✅ Capitalized 'Date'
    const localTime = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true, // ✅ Boolean, not string
    });
    return localTime;
};

export default isoTimeFormat;
