const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "data");
const file = path.join(dir, "students.txt");
// CREATE
fs.mkdir(dir, { recursive: true }, (err) => {
    if (err) throw err;

    fs.writeFile(file, "101, Aman\n102, Riya\n", (err) => {
        if (err) throw err;
        console.log("CREATE: File created");

        // READ
        fs.readFile(file, "utf8", (err, data) => {
            if (err) throw err;
            console.log("READ:\n" + data);

            // UPDATE
            fs.appendFile(file, "103, Karan\n", (err) => {
                if (err) throw err;
                console.log("UPDATE: Record added");

                // DELETE
                fs.unlink(file, (err) => {
                    if (err) throw err;
                    console.log("DELETE: File deleted");
                });
            });
        });
    });
});