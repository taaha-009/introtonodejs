const fs = require("fs");
fs.readFile("example.txt","utf8", (err, data) => {
    if (err) {
        console.error("Error reading file: ", err);
        return;
    }
    console.log("FIle contents: ");
    console.log(data);


    fs.appendFile("newfile.txt", data, (err) => {
        if (err){
            console.error("Error appending to target file", err);
            return;
        }
        console.log("Source file appended to target file successfully!")
    });
});
