import { appendFile } from "fs";
import fs from "fs/promises";

async function allMethods() {
    try {
        let folderName = "TEST";
        let fileName = "hi.txt";
        let reNameFile = "bye.txt";
        let fileKaContent = "Hello CFI CS Students";
        let  filePathLS = "/home/kaif/chalk";


       // 1. Create a folder:-
        // await fs.mkdir(folderName);
        // console.log("folder Created"); 
     
        //2.deleat a folder:-
        // await fs.rmdir(folderName);
        // console.log("folder Deleated");

        //3. File Created:-
        // await fs.writeFile(fileName,fileKaContent);
        // console.log("File Created and content added");

        //4. Read file 
        // let output = await fs.readFile(fileName,"utf-8");
        // console.log(output);

        //5. Rename Files:-
        // await fs.rename(fileName,reNameFile);
        // console.log("File reNamed");

        //6. Delete Files:-
        // await fs.unlink(reNameFile);
        // console.log("File deletad");

        //7. List files:-
        // let list = await fs.readdir(filePathLS);
        // console.log("File update");

        //8. update file:-
        await fs.appendFile(fileName, "\n HELLO HI BYE");
        console.log("File Updated ");


    } catch (error) {
        console.log(error);
    }
}
allMethods();
