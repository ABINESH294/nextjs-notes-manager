import { notes } from "./data"
 
export async function GET() {
    return new Response(JSON.stringify(notes),{
        headers:{
            "Content-type": "text/html"
        },
        status: 201
    })
}
