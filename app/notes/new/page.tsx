export default function NewNote() {
    return (
        <div className=" flex min-h-[calc(100vh-48px)] pt-20 justify-center items-center bg-zinc-100 font-sans dark:bg-black">
            <form action="/api/notes/new" method="POST" className="bg-white border rounded p-4 w-full max-w-100 space-y-3 shadow-2xl">
                <div className="flex justify-between">
                <label className="font-bold">Title</label>
                <input type="text" name="title" className="border rounded p-1 w-50"/>
                </div>
                <div className="flex justify-between">
                <label className="font-bold">Description</label>
                <textarea name="description" className="border rounded p-1 w-50"></textarea>
                </div>
                <div className="flex justify-center">
                <input type="submit" value="Create Note" className="bg-green-700 rounded p-2 text-white"/>
                </div>
            </form>
        </div>
    )
}
