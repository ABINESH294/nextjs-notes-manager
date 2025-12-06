import { notes } from "../data";
import path from "path";
import * as fs from "fs";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export async function POST(request: Request) {
  const response = await request;
  const formData = await response.formData();

  const title = String(formData?.get("title"));
    const description = String(formData?.get("description"));
    const itemId = String(formData?.get('id'))
    if(itemId != "null"){
        const loc = parseInt(itemId) - 1
        console.log("Array thambii...",notes[loc])
        const newObj = {
      id: parseInt(itemId),
      title,
      description,
    };
    notes[loc] = newObj
    }
    else{
        console.log("Neeyada trigger aagura......")
        console.log("Item id vanthu...",itemId)
        const newObj = {
      id: notes.length + 1,
      title,
      description,
    };

  const headersList = await headers();
  
    
    notes.push(newObj);

    
    }
    const fileContent = `export const notes = ${JSON.stringify(
      notes,
      null,
      2
    )};\n`;
    // Path to data.ts
    const filePath = path.join(process.cwd(), "app/api/notes/data.ts");
    // Write file
    await fs.writeFileSync(filePath, fileContent, "utf8");
    
  
  

  redirect("/notes");
}
