import fs from "fs";

export class JsonReader {

    static read(filePath: string): any {

        const file = fs.readFileSync(

            filePath,

            "utf8"

        );

        return JSON.parse(file);

    }

}