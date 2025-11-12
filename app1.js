import fs from "fs/promises";
import readline from "readline-sync"


async function sayHello() {
    try {
        let folderName = readline.question("Enter the Folder name");
        await fs.mkdir(folderName);

        //await fs.rmdir("cfiStudents");
        // console.log("Bhai folder bangya jii");

    } catch (error) {
        console.log(error);
        //console.log(error,name, error.message);
    }
}
sayHello();