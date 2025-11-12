import fs from "fs/promises";
import readline from "readline-sync"

// Make 
async function makeFile() {
    try {
        let fileName = "cfi.txt";
        let fileContent = "Elle,Kaif";

        await fs.writeFile(fileName,fileContent);
    } catch (error) {
        console.log(error);
    }
}

makeFile();
