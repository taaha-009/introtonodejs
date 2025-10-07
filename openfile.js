const fs = require("fs");

fs.open("example.txt", "r", (err, fd) => {
    if (err) {
        console.error("Error opening file:", err);
        return
    }

    console.log("FiLE opened successfully!");
    console.log("File descriptor: ", fd)

    fs.close(fd, (err) => {
        if (err){
        console.error("Error closing file: ", err);
        return;
        }
        console.log("FIle closed successfully")
    });
});